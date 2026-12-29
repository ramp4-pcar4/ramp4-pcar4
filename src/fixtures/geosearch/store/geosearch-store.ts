import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { CustomSearchSource, GeoSearchConfig, QueryFilters, SearchResultItem } from '../definitions';
import type { ProvCode, ProvinceInfo, SourceInfo, SourceKey } from '../dov-tools';
import { fsaToProvLookup, provinceData, sourceNameData } from '../dov-tools';
import { cleanSearchTerm, filterResults, makeSRI, searchOrchestrator } from '../search-logic';
import type { Extent } from '@/geo/api';

export const useGeosearchStore = defineStore('geosearch', () => {
    /**
     * Active filters on the UI
     */
    const queryParams = ref<QueryFilters>({
        source: '..',
        province: '..',
        extent: undefined
    });

    /**
     * State of the "results in the map extent" filter check
     */
    const filterByExtent = ref<boolean>(false);

    /**
     * What the user has typed in the search box. Not cleaned up
     */
    const searchVal = ref<string>('');

    /**
     * searchVal, but with magic regex applied. Used for highlighting the search term in the result list
     */
    const searchRegex = ref<string>('');

    /**
     * Tracks previous search, used to tell if new search is actually different or just whitepace changes / tomfoolery
     */
    const lastSearchVal = ref<string>('');

    /**
     * This represents the active, visible search (typed words and any filters)
     */
    const filteredResults = ref<Array<SearchResultItem>>([]);

    /**
     * This is the contents of the last server search result from the current search term.
     * Is used as input for local filters (like bounding box, province, etc) without re-querying the services.
     */
    const unfilteredResults = ref<Array<SearchResultItem>>([]);

    /**
     * When true, shows the loading indicator
     */
    const loadingResults = ref<boolean>(false);

    /**
     * If our service call failed
     */
    const failedService = ref<boolean>(false);

    const serviceUrl = ref<string>('');

    /**
     * The server sources we are willing to entertain. Custom source keys should not enter into this list
     */
    const serviceSources = ref<Array<SourceKey>>([]);

    /**
     * Allows a custom prioritization of results based on the category value. Uses the visible term.
     */
    const categorySort = ref<Array<string>>([]);

    /**
     * Any registered custom sources
     */
    const customSources = ref<Array<CustomSearchSource>>([]);

    /**
     * Timestamp for tracking the most recent web request to GeoLocation service
     */
    const raceTimer = ref<number>(0);

    // TODO ideally we wouldn't need this and could just bind to the reactive instance.$i18n.locale.value
    //      It seems stores are not tied to the instance (maybe?), so doing this for now.
    //      If there is a smart way to link it, do so cuz this is a bit silly
    /**
     * The active language.
     */
    const gsLang = ref<'en' | 'fr'>('en');

    const sortyMcGhee = (itemA: ProvinceInfo | SourceInfo, itemB: ProvinceInfo | SourceInfo): number =>
        itemA.name.localeCompare(itemB.name, undefined, { sensitivity: 'case' });

    /**
     * Returns the list of province code/name objects in the active language, sorted by name
     */
    const provinceList = computed<Array<ProvinceInfo>>(() => provinceData[gsLang.value].toSorted(sortyMcGhee));

    /**
     * Returns the list of valid sources code/name objects in the active language, sorted by name
     */
    const sourceList = computed<Array<SourceInfo>>(() => {
        const uniqueCustomSauces = new Set(customSources.value.map(cs => cs.sourceName || cs.catName));

        const visibleServerSauces = sourceNameData[gsLang.value].filter(
            s => s.code === '..' || serviceSources.value.includes(s.code)
        );

        const theWholeFamily = visibleServerSauces.concat(
            Array.from(uniqueCustomSauces).map(usName => ({ code: usName, name: usName }) as SourceInfo)
        );

        return theWholeFamily.toSorted(sortyMcGhee);
    });

    /**
     * Sets up things with a new config / new language
     * @param lang
     * @param config
     */
    function initService(lang: string, config: GeoSearchConfig = {}) {
        gsLang.value = lang as 'en' | 'fr';

        serviceUrl.value = config.serviceUrl || 'https://geolocator.api.geo.ca/';

        if (serviceUrl.value.at(-1) !== '/') {
            serviceUrl.value = serviceUrl.value + '/';
        }

        // NOTE: empty array is valid. This is the setting to force geosearch to only use custom sources.
        serviceSources.value = config.settings?.serviceSources ?? [
            'geonames',
            'locate',
            'nominatim',
            'fsa',
            'nts',
            'latlon'
        ];

        categorySort.value = config.settings?.sortOrder ?? [];

        if (config.customSources?.length) {
            customSources.value = config.customSources.map(src => {
                if (!Array.isArray(src.data)) {
                    src.data = [];
                }

                // IDEA: would it be faster to pre-compute all the SearchResultItems once?
                //       would save us generating these objects every search.
                //       would keep larger objects in memory tho, especially if only a few
                //       things ever get searched.
                //       The province lookup is the only non-basic call in the object construction

                return {
                    ...src,
                    onSearch: async (searchTermRegex: RegExp): Promise<SearchResultItem[]> => {
                        return src.data
                            .filter(item => searchTermRegex.test(item.name))
                            .map<SearchResultItem>(item => {
                                const r = makeSRI(
                                    item.name,
                                    'nme',
                                    // cheating. we can't know 3rd party sources at compile time so force the "its a key"
                                    src.sourceName as SourceKey,
                                    item.bbox,
                                    (item.bbox[1] + item.bbox[3]) / 2,
                                    (item.bbox[0] + item.bbox[2]) / 2,
                                    src.catName,
                                    0,
                                    '',
                                    '',
                                    abbrToProvince(item.prov)
                                );
                                r.mOrder = -1; // we matched the regex. Setting this here saves us from regexing again in the master sorter.
                                return r;
                            });
                    }
                };
            });
        }
    }

    /**
     * Update province filter value.
     *
     * @function setProvince
     */
    function setProvince(newProvince: ProvCode): void {
        queryParams.value.province = newProvince || '..';
        // run query after province filter changes
        runQueryOnUI();
    }

    /**
     * Update source filter value.
     *
     */
    function setSource(newSource: SourceKey): void {
        queryParams.value.source = newSource || '..';
        // run query after type filter changes
        runQueryOnUI();
    }

    /**
     * Reset both province and source filters
     */
    function clearProvSourceFilters(): void {
        // do this in combo method to avoid re-running the query twice
        queryParams.value.province = '..';
        queryParams.value.source = '..';
        runQueryOnUI();
    }

    /**
     * Update current search val, updates the regex for hilighting
     *
     * @function setSearchTerm
     * @param   {string}    searchTerm  current geosearch search value term
     */
    function setSearchTerm(searchTerm: string): void {
        searchVal.value = searchTerm;

        // run query after search term changes
        runQueryOnUI();
    }

    /**
     * Toggle map extent filter.
     *
     * @function setMapExtent
     * @param {MapExtentFilter} mapExtent current map extent info
     */
    function setMapExtent(mapExtent: Extent | undefined): void {
        if (filterByExtent.value) {
            if (mapExtent && mapExtent.sr?.wkid !== 4326) {
                throw new Error('an extent that was not projected to wkid 4326 was passed to the geosearch store');
            }

            queryParams.value.extent = mapExtent;

            // re-run query
            runQueryOnUI();
        }
    }

    /**
     * Toggle map extent filter.
     *
     * @function setMapExtent
     * @param {MapExtentFilter} mapExtent current map extent info
     */
    function setMapExtentCheckbox(toggleValue: boolean): void {
        filterByExtent.value = toggleValue;

        if (!toggleValue) {
            // if turned off, remove the extent from the filter
            queryParams.value.extent = undefined;
        }

        // run query after toggling map extent filters
        runQueryOnUI();
    }

    /**
     * Get the province information for a province name
     * @param provName the name in the active language
     */
    function nameToProvince(provName: string): ProvinceInfo {
        return provinceData[gsLang.value].find(pvi => pvi.name === provName)!;
    }

    /**
     * Get the province information for a province abbreviation
     * @param provAbbr the prov abbreviation
     */
    function abbrToProvince(provAbbr: ProvCode): ProvinceInfo {
        return provinceData[gsLang.value].find(pvi => pvi.code === provAbbr)!;
    }

    /**
     * Get the province information for a province abbreviation
     * @param provAbbr the prov abbreviation
     */
    function sourceKeyToName(sourceKey: SourceKey): string {
        return sourceList.value.find(si => si.code === sourceKey)?.name || '';
    }

    /**
     * Get the province information belonging to an FSA
     * @param fsa three-char FSA
     */
    function fsaToProvince(fsa: string): ProvinceInfo {
        // NOTE this really isn't used anymore, since the new fsa server source provides province.
        //      could delete, could keep as it might be useful somehow?
        let provCode: ProvCode;

        const fancyFSA = fsa.toUpperCase();
        const firstLetter = fancyFSA.substring(0, 1);
        if (firstLetter === 'X') {
            // NTW & NV share the X. no easy way to derive but there are only 6 so hardcoding.
            if (fancyFSA === 'X0A' || fancyFSA === 'X0B' || fancyFSA === 'X0C') {
                provCode = 'NU';
            } else {
                provCode = 'NT';
            }
        } else {
            provCode = fsaToProvLookup[firstLetter] || '..';
        }

        return abbrToProvince(provCode);
    }

    /**
     * Runs the geosearch query based on what is on screen / in store, and updates the screen and store as the query runs
     */
    function runQueryOnUI(): void {
        // flag fun
        failedService.value = false;
        loadingResults.value = true;

        // Replace bad characters with empty string because the default geocratis service
        // returns rubbish results if any of these characters are used, so we ignore them.

        const cleanedSearchVal = cleanSearchTerm(searchVal.value);
        if (!cleanedSearchVal) {
            filteredResults.value = [];
            unfilteredResults.value = [];
            loadingResults.value = false;
            lastSearchVal.value = '';
        } else {
            // run new query if different search term is entered

            if (cleanedSearchVal !== lastSearchVal.value) {
                const localTime = Date.now();
                raceTimer.value = localTime; // save the latest
                searchOrchestrator(cleanedSearchVal, useGeosearchStore()).then(searchResult => {
                    // ensure this server result is tied to the most recent request
                    if (localTime === raceTimer.value) {
                        failedService.value = searchResult.serverFailed;

                        // store data for current search term
                        lastSearchVal.value = cleanedSearchVal;
                        unfilteredResults.value = searchResult.results;
                        searchRegex.value = searchResult.termRegex;

                        // replace old saved results

                        const filteredData = filterResults(
                            // @ts-expect-error it will not respect that it is the same interface, despite being the same interface.
                            queryParams.value,
                            unfilteredResults.value
                        );
                        filteredResults.value = filteredData;
                        loadingResults.value = false;
                    }
                });
            } else {
                // otherwise no new search term so we only need to filter on query param values
                const filteredData = filterResults(
                    // @ts-expect-error it will not respect that it is the same interface, despite being the same interface.
                    queryParams.value,
                    unfilteredResults.value
                );
                filteredResults.value = filteredData;
                loadingResults.value = false;
            }
        }
    }

    return {
        categorySort,
        customSources,
        failedService,
        filterByExtent,
        filteredResults,
        gsLang,
        lastSearchVal,
        loadingResults,
        provinceList,
        queryParams,
        searchRegex,
        searchVal,
        serviceSources,
        serviceUrl,
        sourceList,
        unfilteredResults,
        abbrToProvince,
        clearProvSourceFilters,
        fsaToProvince,
        initService,
        nameToProvince,
        setMapExtent,
        setMapExtentCheckbox,
        setProvince,
        setSearchTerm,
        setSource,
        sourceKeyToName
    };
});

export type GeosearchStore = ReturnType<typeof useGeosearchStore>;
