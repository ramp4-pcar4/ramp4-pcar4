// Handles the act of searching for stuff

import type {
    BoundingBox,
    FlavourKey,
    GeoLocatorServiceResult,
    QueryFilters,
    QueryResponse,
    SearchResultItem,
    SearchTermMetadata
} from './definitions';
import type { ProvinceInfo, SourceKey } from './dov-tools';
import type { GeosearchStore } from './store';
import to from 'await-to-js';
import axios from 'redaxios';

/**
 * Runs a url that expects a JSON return value. Returns the result when it arrives
 * @param url
 * @returns
 */
export const jsonRequest = async (url: string): Promise<Array<GeoLocatorServiceResult>> => {
    const [rErr, rRes] = await to(axios.get(url));

    if (rErr) {
        console.error('Request error from ' + url);
        console.error(rErr);
        return Promise.reject('Could not load results from GeoLocation API.');
    } else {
        return rRes.data;
    }
};

/**
 * Generate a search url.
 * @returns the url
 */
function generateSearchUrl(
    termMetadata: SearchTermMetadata,
    gsStore: GeosearchStore,
    sources: Array<SourceKey>
): string {
    const baseUrl = gsStore.serviceUrl;

    // latlon needs special `lat,lon` format. otherwise use cleaned up term and add a * to allow for substring matches.
    // note that attempting a prefix * (i.e. '*' + term ) will result in the service sending back random stuff...appears to act like a match-everything.
    const searchTerm =
        termMetadata.flav === 'llg' ? `${termMetadata.lat},${termMetadata.lon}` : termMetadata.parsedTerm + '*';

    // turn server sources into comma delim string
    // nts nonsense: we are using 'locate' as the source since its better for nts. for other searches, remove 'nts'
    // since we never want service in that case.
    const fancyKeys = termMetadata.flav === 'nts' ? 'locate' : sources.filter(s => s !== 'nts').join(',');

    return baseUrl + '?q=' + searchTerm + '&lang=' + gsStore.gsLang + '&keys=' + fancyKeys;
}

/**
 * Makes a bbox around a point based lon lat
 *
 * @param lon longitude
 * @param lat latitude
 * @param expand factor (in degrees) to push out each side
 * @returns four number bbox array
 */
const fakeBBox = (lon: number, lat: number, expand: number): BoundingBox => [
    lon - expand,
    lat - expand,
    lon + expand,
    lat + expand
];

/**
 * Strips any nasty chars from a search term, and trims it
 */
export function cleanSearchTerm(rawTerm: string): string {
    return rawTerm.replace(/["!*$+?^{}()|[\]\\]/g, '').trim();
}

/**
 * Create a Search Result Item
 */
export function makeSRI(
    name: string,
    flav: FlavourKey,
    source: SourceKey,
    bbox: BoundingBox,
    lat: number,
    lon: number,
    category: string,
    rampOrder?: number,
    minorLoc?: string,
    majorLoc?: string,
    prov?: ProvinceInfo
): SearchResultItem {
    return {
        name,
        category,
        bbox,
        lat,
        lon,
        flav,
        source,
        minorLoc: minorLoc || '',
        majorLoc: majorLoc || '',
        province: prov,
        rOrder: rampOrder || 0,
        lOrder: 0,
        mOrder: 0
    };
}

/**
 * Tests a string against a goal string and returns a levenshtein distance number.
 * The lower the number, the better the match.
 *
 * @param goalText gold standard text we are comparing against. should be provided lowercased
 * @param testText text to evaluate against the goal
 * @returns a weight number
 */
function levenshteinDistance(goalText: string, testText: string): number {
    // sanitize strings
    testText = testText.toLowerCase().trim();

    /* Use a modified levenshtein distance algorithm to compute the 'distance' between the query and the result.
         The distance is computed by assessing each letter where:
         - insertion costs 0.2
         - deletion, substitution cost 1
        */
    const levDistance = [];
    for (let i = 0; i <= testText.length; i++) {
        levDistance[i] = [i];
        for (let j = 1; j <= goalText.length; j++) {
            levDistance[i][j] =
                i === 0
                    ? j
                    : Math.min(
                          levDistance[i][j - 1] + 1, // delete
                          levDistance[i - 1][j] + 0.2, // insert
                          levDistance[i - 1][j - 1] + (goalText[j - 1] === testText[i - 1] ? 0 : 1) // substitute
                      );
        }
    }
    return levDistance[testText.length][goalText.length];
}

/**
 * Returns true if an item meets our display quality standards
 */
function qualityServerResult(
    glsr: GeoLocatorServiceResult,
    serverSources: Array<SourceKey>,
    searchMetadata: SearchTermMetadata
): boolean {
    // when doing an nts flavoured search, we use 'locate' source since it's better than 'nts' source.
    // but the service will send back other rubbish from 'locate'.

    if (glsr.key === 'locate' && glsr.category === 'NTS') {
        if (searchMetadata.flav === 'nts') {
            // its an nts record and user entered an nts code. so even though the key is not 'nts',
            // we want the record.  The converter to standard records will re-assign the key.
            return true;
        } else if (!serverSources.includes('nts')) {
            // user did not type in an nts code, and we have banned nts results in the config.
            // so even if 'locate' is in the server sources, we want this record gone (it's nts). the check below
            // wont catch it, so nuke it here.
            return false;
        }
    }

    // the server has the habit of returning sources we didn't ask for. so we need to do their job and filter here
    if (!serverSources.includes(glsr.key)) {
        return false;
    }

    // TODO once we have all the restrictions, optimize to reduce reduntant IF statements
    //      Maybe create a Map() of key+category combos for greased lightning lookup

    if (glsr.key === 'locate' && glsr.category === 'Intersection') {
        // Intersection is same in both langs
        return false;

        // address filter
        // not sure how we want to proceed with new service
        // if going by old rules, we would remove any records where key = 'locate' and category != 'Street' or 'Rue'
        // maybe make this a flag??
        // for now, show everything except Intersection (which we're culling above)
    }

    if (glsr.key === 'nominatim' && ['Building', 'Bâtiment', 'Amenity', 'Commodité'].includes(glsr.category)) {
        // is 'Intersection' valid, or did I just cut n paste from locate and forget to delete?
        // removing for now, add back if hits appear,
        //
        // consider , 'Place','Lieu'
        // unsure what these entail. i've seen addresses, are there others that are useful?
        //
        // consider 'Boundary'. not sure what this entails might be like "city limits" type thing. to find french, search "Steeles"
        /// have also found "Thompson" (manitoba)

        return false;
    }

    return true;
}

/**
 * Sorts the results (and updates the order values on the result array)
 * @param unsortedResults what to sort. wont sort this array, but will modifiy the order properties of array items
 * @param gsStore
 */
function sortResults(
    unsortedResults: Array<SearchResultItem>,
    searchTerm: string,
    searchRegex: RegExp,
    gsStore: GeosearchStore
): Array<SearchResultItem> {
    // apply category sorting, if defined
    const categorySorter = gsStore.categorySort;
    const longth = categorySorter.length;

    if (longth) {
        // map category to index
        const indexLookup = new Map<string, number>(categorySorter.map((c, i) => [c, i]));

        unsortedResults.forEach(sri => {
            // only inspect non-special items
            if (sri.rOrder > -1) {
                sri.rOrder = indexLookup.get(sri.category) ?? longth;
            }
        });
    }

    // apply levenshtein sorting AND apply regex match.
    // TODO should we apply the accent remover to levenshtein? Would need to apply that to every result name as well for valid comparison.
    //      we are already lowercasing so its just the accent encoding that's extra.
    //      as is, will match accent to accent better.
    //      but, if user doesn't type the accent, it will have a poorer match
    const cleanTerm = searchTerm.trim().toLowerCase();

    unsortedResults.forEach(sri => {
        sri.lOrder = levenshteinDistance(cleanTerm, sri.name);

        if (sri.mOrder > -1) {
            sri.mOrder = searchRegex.test(sri.name) ? -1 : 1;
        }
    });

    // sort everything

    const sortedResults = unsortedResults.toSorted((a, b) => {
        const mVal = a.mOrder - b.mOrder;
        if (mVal) {
            // good match values were different, use that
            return mVal;
        } else {
            const rVal = a.rOrder - b.rOrder;
            if (rVal) {
                // ramp sort values were different, use that
                return rVal;
            } else {
                // ramp sort values were the same, so use levenshtein value
                return a.lOrder - b.lOrder;
            }
        }
    });

    return sortedResults;
}

/**
 * Takes a string and converts it to an equivalent string that is lowercase and
 * has all accents removed from letters (e.g. é becomes e )
 */
export function lowerNoAccent(val: string): string {
    // trickery to convert accent characters to their base letters.
    // the NFD thing converts to unicode "canonical decomposition". This splits stuff like ö into an o and a unicode for the dots.
    // the replace targets the range of unicode that represent the different accent symbols.  so we're essentially stripping them out.
    // then we to-lower which does that but also re-assembles everything into a basic string

    return val
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

/**
 * Make the regex that search result items use for determining what to highlight
 * (accounting for character accents).
 *
 * @param {string} searchTerm current geosearch search value term. It has already been cleaned of forbidden characters
 */
export function makeSearchHighlightRegex(searchTerm: string): string {
    // List of all character accents
    // (NOTE: probably not a comprehensive list, add more as encountered)
    const accentedChars: { [key: string]: string } = {
        a: 'àáâãäåāăąǎȁȃȧạảấầẩẫậắằẳẵặ',
        b: 'ḃɓḅḇ',
        c: 'çćĉċč',
        d: 'ďḋḍḏḑḓ',
        e: 'èéêëēĕėęěȅȇẹẻẽếềểễệ',
        f: 'ƒḟ',
        g: 'ĝğġģǧǵḡ',
        h: 'ĥȟḣḥḧḩḫẖ',
        i: 'ìíîïĩīĭįıȉȋịỉĩ',
        j: 'ĵǰɉ',
        k: 'ķĸƙḳḵ',
        l: 'ĺļľŀłḷḹḻḽ',
        m: 'ḿṁṃ',
        n: 'ñńņňŉŋǹṅṇṉṋ',
        o: 'òóôõöōŏőơǒǫǭȍȏȯọỏốồổỗộớờởỡợ',
        p: 'ṕṗ',
        r: 'ŕŗřȑȓṛṝṟ',
        s: 'śŝşšșṡṣṥṧṩ',
        t: 'ţťŧțṫṭṯṱẗ',
        u: 'ùúûüũūŭůűųưǔǖǘǚǜȕȗụủứừửữự',
        v: 'ṽṿ',
        w: 'ẁẃŵẅẇẉẋ',
        x: 'ẋẍ',
        y: 'ỳýŷÿỹȳẏẙỵỷỹ',
        z: 'źżžẑẓẕ'
    };

    // Strip out all accents first, to make life easier
    // For highlighting purposes, we want to treat accented characters as normal ones & vice versa
    searchTerm = lowerNoAccent(searchTerm);

    return searchTerm
        .trim()
        .split(/\s+/)
        .map(word =>
            Array.from(word)
                .map(c => {
                    // If character has accents, add them as equivalent replacements to the regex
                    if (Object.keys(accentedChars).includes(c)) {
                        return '[' + c + accentedChars[c] + ']';
                    }

                    // Escape special regex characters (like '.'), so the string isn't broken
                    return c.replace(/[.\\]/g, '\\$&');
                })
                .join('')
        )
        .join('|');
}

/**
 * Regexes the raw input search, tries to determin a valid flavour, and makes a cleaned/parsed value
 * @param searchTerm
 * @param serviceSources
 */
function inspectSearchTerm(searchTerm: string, serviceSources: Array<SourceKey>): SearchTermMetadata {
    let parsedInput: string;
    let searchFlav: FlavourKey = 'nme';
    let resultLat: number = 0;
    let resultLon: number = 0;

    searchTerm = searchTerm.toUpperCase();

    const latLngRegDD =
        /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)(\s*[,|;\s]\s*)[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/;
    const ntsReg = /^\d{2,3}[A-P]/;
    const fsaReg = /^[ABCEGHJKLMNPRSTVXY]\d[A-Z]/;

    if (latLngRegDD.test(searchTerm) && serviceSources.includes('latlon')) {
        // Lat/Long search in decimal degrees format
        searchFlav = 'llg';

        parsedInput = searchTerm;

        // remove extra spaces and delimiters (the filter). convert string numbers to floaty numbers
        // this will be [Latitude, Longitude], which is [y, x] so be careful!
        const coords = parsedInput
            .split(/[\s|,|;|]/)
            .filter(n => !isNaN(n as any) && n !== '')
            .map(n => parseFloat(n));

        resultLat = coords[0];
        resultLon = coords[1];
    } else if (fsaReg.test(searchTerm) && serviceSources.includes('fsa')) {
        // FSA search (postal area code)
        searchFlav = 'fsa';

        parsedInput = searchTerm.substring(0, 3);
    } else if (ntsReg.test(searchTerm) && serviceSources.includes('nts')) {
        // NTS search

        searchFlav = 'nts';

        // NOTE: this padding was in the original code, but written in such a way that it was never used.
        //       it doesn't seem to care? E.g. 064D and 64D both hit the NTS entry.
        //       There was an `.equals()` method for comparing two NTS queries, it may have been utilized there.
        //       The equals method wasn't being used either and got removed.
        //
        // front pad 0 if NTS starts with two digits
        // query = isNaN(parseInt(query[2])) ? '0' + query : query;

        parsedInput = searchTerm.substring(0, 6);
    } else {
        // just searching on the text input. encode for web

        parsedInput = encodeURIComponent(searchTerm.trim());
    }

    return { flav: searchFlav, parsedTerm: parsedInput, lat: resultLat, lon: resultLon };
}

// ville matches city and town. Municipality is same in both langs.  County is same in both langs.
// TODO maybe add per-source restrictions. would make faster.
//      - locate : 'City Of ', 'Ville Of ', 'Township Of ', 'Villeship Of ', Municipality Of ', 'Town Of '
//      - geonames: 'County of ' <-- notice lower case "of"
const redundantNamePrefixes = [
    'City Of ',
    'Town Of ',
    'Ville Of ',
    'Township Of ',
    'Villeship Of ',
    'Municipality Of ',
    'County of '
];

/**
 * Converts a result from geolocate server to our standard format. Attempts to handle a lot of
 * the inconsistency and trickery of result formats.
 */
function convertGLSRtoSRI(glsr: GeoLocatorServiceResult, gsStore: GeosearchStore): SearchResultItem {
    // geonames can have a "location" sitting in the tag value. add them onto the primary name
    // so the format aligns with other sources.
    // sometimes (usually on record in quebec), the name or tag value is using a ; to delimit things.
    // convert them to comma so we have a unified delimiter.
    const enhancedName = (
        glsr.key === 'geonames' && Array.isArray(glsr.tag) && glsr.tag.length
            ? glsr.name + ', ' + glsr.tag[0]
            : glsr.name
    ).replaceAll('; ', ', ');

    // remove any overly-verbal prefixes from the value
    // TODO is there a smarter / more efficient way to do this? Prob a nothingburger overall, but looks ugly
    // TODO might need to make case in-sensitive??  see comments on redundantNamePrefixes above
    const strippedName = redundantNamePrefixes.reduce(
        (nameInProgress, termToRemove) => nameInProgress.replaceAll(termToRemove, ''),
        enhancedName
    );

    // break apart the primary name and any location texts into array of strings.
    const splitName = strippedName.split(', ');

    /**
     * Our tracker to find a valid province for the result
     */
    let provObject: ProvinceInfo | undefined = glsr.province ? gsStore.nameToProvince(glsr.province) : undefined;

    // Handle: a split name that is a Province or a split name with the "Province (Category)" format.
    //         also if record was missing province field, try to use above to derive it
    const categoryPattern = ' (' + glsr.category + ')';
    const integerRegex = /^\d+$/;
    const perfectedNames = splitName
        .map((individualSplit, i) => {
            // skip the first item. that is the name and shouldn't be messed with.
            if (i > 0) {
                let modifiedName = individualSplit;

                if (individualSplit.endsWith(categoryPattern)) {
                    // chop off the (Category) part.
                    modifiedName = individualSplit.slice(0, -categoryPattern.length);
                }

                if (!provObject) {
                    // the server record is missing province, see if our modified name is a province name.
                    // we either get a hit, or provObject remains undefned.
                    provObject = gsStore.nameToProvince(modifiedName);
                }

                if (
                    modifiedName === provObject?.name ||
                    modifiedName === 'Québec' ||
                    integerRegex.test(modifiedName) ||
                    modifiedName === splitName[0]
                ) {
                    // our modified name is a province. we dont want to display it (its already shown with prov abbr).
                    // we have special case for Québec. English mode has Quebec, but some records from the province will have french spelling
                    // in the extra names found in the tag.  It fails the prov match due to the accent, so then you see Québec QB in the final result.
                    // OR
                    // our name is just an integer. Tends to happen on some location results. Not sure what they mean, could be a street number sneaking in,
                    // but we dont want to show it as some isolated random number
                    // OR
                    // our split name is a dupe of the primary name

                    modifiedName = '';
                }

                return modifiedName;
            } else {
                return individualSplit;
            }
        })
        .filter(n => n);

    // odd case where we have duplicate location names following the main name
    if (perfectedNames.length > 2 && perfectedNames[1] === perfectedNames[2]) {
        perfectedNames[2] = '';
        // yes will put a blank in the middle if we have array length 4+, but that is super rare.
        // odds of having ['primary', 'placeX', 'placeX', 'something else'] seems miniscule.
        // if it becomes a problem, turn perfectedNames into a `let` var and re-do the filter here.
    }

    let resFlav: FlavourKey = 'nme';
    let srvKey = glsr.key;
    if (srvKey === 'fsa') {
        resFlav = 'fsa';
    } else if (srvKey === 'locate' && glsr.category === 'NTS') {
        resFlav = 'nts';
        // make it look like it came from nts source
        srvKey = 'nts';
    }

    return makeSRI(
        perfectedNames[0] || '---',
        resFlav,
        srvKey,
        glsr.bbox || fakeBBox(glsr.lng, glsr.lat, 0.02),
        glsr.lat || 0,
        glsr.lng || 0,
        glsr.category || (gsStore.gsLang === 'en' ? 'Uncategorized' : 'Non classifié(e)'),
        0,
        perfectedNames[1] || '',
        perfectedNames[2] || '',
        provObject
    );
}

/**
 * Modifies a results array to sweeten up special items. Things like: add custom priorities, change ugly category names, add fancy custom results
 *
 * @param notSpecialResults array of results. Array gets modified!
 * @param searchMetadata
 * @param gsStore
 */
function makeSpecialResults(
    notSpecialResults: Array<SearchResultItem>,
    searchMetadata: SearchTermMetadata,
    gsStore: GeosearchStore
): void {
    const flavourFlav = searchMetadata.flav;

    // if lat/lon case, make a custom result for the lat/lon
    if (flavourFlav === 'llg') {
        const fancyLL = makeSRI(
            `${searchMetadata.lat},${searchMetadata.lon}`,
            'llg',
            'latlon',
            fakeBBox(searchMetadata.lon, searchMetadata.lat, 0.015),
            searchMetadata.lat,
            searchMetadata.lon,
            // same string for both langs, nice!
            'Latitude/Longitude',
            -1
        );

        notSpecialResults.push(fancyLL);
    }

    // update the nts & fsa category names. they are not bilingual and not what we want to display
    //      fsa will be "Postal Code" (both langs)
    //      nts will be "NTS Grid 1:250000" (both langs)
    const en = gsStore.gsLang === 'en';
    const fsaCat = en ? 'Forward Sortation Area' : `Région De Tri D'Acheminement`;
    const ntsCat = en ? 'National Topographic System' : 'Système National De Référence Cartographique';

    notSpecialResults.forEach(res => {
        if (res.source === 'fsa') {
            res.category = fsaCat;

            if (flavourFlav === 'fsa') {
                // was an fsa search, prioritize
                res.rOrder = -1;
            }
        } else if (res.source === 'nts') {
            res.category = ntsCat;

            if (flavourFlav === 'nts') {
                // was an nts search, prioritize
                res.rOrder = -1;
            }
        }
    });
}

/**
 * Helper function that filters results based on query parameters.
 */
export function filterResults(searchFilter: QueryFilters, data: Array<SearchResultItem>): Array<SearchResultItem> {
    if (searchFilter.extent) {
        // ensure bbox boundaries are within the current map extent properties
        const extent = searchFilter.extent;

        // NOTE: prior to the big refactor, this filter would only accept results whos .bbox was entirely contained
        //       in the filter extent. Have relaxed it to be the centroid within the filter extent.
        data = data.filter(
            r => r.lon <= extent.xmax && r.lat <= extent.ymax && r.lon >= extent.xmin && r.lat >= extent.ymin
        );
    }

    if (searchFilter.province && searchFilter.province !== '..') {
        console.log('about to filter by province. pre-filtered data follows. prov filter: ' + searchFilter.province);
        console.log(data);

        data = data.filter(r => r.province?.code === searchFilter.province);
    }

    if (searchFilter.source && searchFilter.source !== '..') {
        data = data.filter(r => r.source === searchFilter.source);
    }

    return data;
}

/**
 * Executes a search, collects data from all valid sources, sorts based on rules.
 * Does not filter the result.
 * @param searchTerm what the user typed, pre-cleaned up ( using cleanSearchTerm() )
 * @param gsStore access to the geosearch store
 * @param sourceOverride allows an API call to use a different set of service sources than what the config dictated
 * @returns
 */
export async function searchOrchestrator(
    searchTerm: string,
    gsStore: GeosearchStore,
    sourceOverride?: Array<SourceKey>
): Promise<QueryResponse> {
    let serverIsToast = false;

    // check out our search term
    const inspectorResult = inspectSearchTerm(searchTerm, gsStore.serviceSources);
    const searchFlav = inspectorResult.flav;
    const searchTermRegexString = makeSearchHighlightRegex(searchTerm);
    const searchTermRegex = new RegExp(searchTermRegexString, 'i');
    let serverSourceKeyList: Array<SourceKey>;

    if (searchFlav === 'fsa' || searchFlav === 'nts') {
        serverSourceKeyList = [searchFlav];
    } else {
        // strip out our system values (stuff the service wont respect)
        serverSourceKeyList = (sourceOverride ?? gsStore.serviceSources).filter(k => !(k === 'latlon' || k === '..'));
    }

    let serverResult: Array<SearchResultItem>;

    if (serverSourceKeyList.length) {
        // hit the service
        const url = generateSearchUrl(inspectorResult, gsStore, serverSourceKeyList);

        const [rErr, serverResultRaw] = await to(jsonRequest(url));

        console.log('geolocate server result:');
        console.log(serverResultRaw);

        if (rErr || !Array.isArray(serverResultRaw)) {
            // server can return a valid response when a problem happens; often an object with a message property
            console.error('GeoLocate service failed: ', rErr || serverResultRaw);
            serverIsToast = true;
        }

        serverResult = serverIsToast
            ? []
            : serverResultRaw!
                  .filter(glsr => qualityServerResult(glsr, serverSourceKeyList, inspectorResult))
                  .map(r => convertGLSRtoSRI(r, gsStore));
    } else {
        // we've config'd for no server hits
        serverResult = [];
    }

    // hit any custom sources

    const customResult = (await Promise.all(gsStore.customSources.map(src => src.onSearch(searchTermRegex)))).flat();

    const rawTotalResults = serverResult.concat(customResult);

    // insert / adjust any fancy results
    makeSpecialResults(rawTotalResults, inspectorResult, gsStore);

    // sort results
    const sortedResults = sortResults(rawTotalResults, searchTerm, searchTermRegex, gsStore);

    console.log('finished unfiltered results');
    console.log(sortedResults);

    return {
        results: sortedResults,
        serverFailed: serverIsToast,
        termRegex: searchTermRegexString
    };
}
