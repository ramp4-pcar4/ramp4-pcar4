<template>
    <panel-screen :panel="panel">
        <template #header>{{ t('geosearch.title') }}</template>

        <template #content>
            <div class="flex flex-col h-full">
                <geosearch-bar></geosearch-bar>
                <geosearch-top-filters></geosearch-top-filters>
                <loading-bar class="flex-none" v-if="loadingResults"></loading-bar>
                <div class="text-red-900 text-xs px-8 mb-10" v-if="failedService && !loadingResults">
                    {{ t('geosearch.serviceError') }}
                </div>
                <div
                    class="px-8 mb-10 py-8 flex-grow text-wrap border-y border-gray-600 overflow-y-auto"
                    v-if="cleanedSearchVal && searchResults.length === 0 && !loadingResults"
                >
                    <span class="relative h-48"
                        >{{ t('geosearch.noResults')
                        }}<span class="font-bold text-blue-600">"{{ cleanedSearchVal }}"</span></span
                    >
                </div>
                <!-- The list of results -->
                <ul
                    class="rv-results-list flex-grow mb-5 border-t border-b border-gray-600 overflow-y-auto"
                    v-focus-list
                    v-if="searchResults.length > 0"
                >
                    <li class="relative h-68" v-for="(result, idx) in searchResults" v-bind:key="idx">
                        <button
                            type="button"
                            class="absolute inset-0 h-full w-full hover:bg-gray-300 default-focus-style"
                            @click="zoomIn(result)"
                            v-focus-item="'show-truncate'"
                            style="border-bottom: 1px solid lightgray"
                            truncate-trigger
                        >
                            <div class="rv-result-description px-8">
                                <div
                                    class="flex-1 text-left truncate font-bold leading-tight"
                                    v-truncate="{
                                        externalTrigger: true,
                                        options: { placement: 'top-start' }
                                    }"
                                >
                                    <div class="flex justify-between">
                                        <span v-html="highlightSearchTerm(result)" class="truncate"></span>
                                        <template v-if="result.province">
                                            <span class="hidden">{{ '; ' }}</span>

                                            <span class="text-gray-600 text-sm">
                                                &nbsp;{{ result.province.code }}</span
                                            ></template
                                        >
                                    </div>

                                    <div>
                                        <!-- 2nd line -->
                                        <template v-if="result.minorLoc">
                                            <span class="hidden">{{ '; ' }}</span>
                                            <span class="text-gray-600 text-sm">{{ locationString(result) }}</span>
                                        </template>
                                        <span v-else class="text-sm">&nbsp;</span>
                                    </div>
                                    <div v-if="result.category || result.source" class="flex justify-between">
                                        <!-- 3rd line -->
                                        <span class="hidden">{{ '; ' }}</span>

                                        <span class="text-xs font-normal">{{ result.category || ' ' }}</span>
                                        <template v-if="result.category && result.source">
                                            <span class="hidden">{{ '; ' }} </span>
                                            <span class="text-xs">&nbsp;</span>
                                        </template>

                                        <span v-if="result.source" class="text-xs font-normal truncate">{{
                                            sourceName(result)
                                        }}</span>
                                    </div>
                                </div>
                            </div>
                        </button>
                    </li>
                </ul>
                <geosearch-bottom-filters class="mt-auto"></geosearch-bottom-filters>
            </div>
        </template>
    </panel-screen>
</template>

<script setup lang="ts">
import { computed, inject, toRaw } from 'vue';
import type { PropType } from 'vue';
import type { InstanceAPI, PanelInstance } from '@/api';
import { GlobalEvents } from '@/api';
import { Polygon, SpatialReference } from '@/geo/api';
import { useGeosearchStore } from './store/index';
import GeosearchBar from './components/search-bar.vue';
import GeosearchTopFilters from './components/top-filters.vue';
import GeosearchBottomFilters from './components/bottom-filters.vue';
import LoadingBar from './components/loading-bar.vue';

import { useI18n } from 'vue-i18n';
import type { SearchResultItem } from './definitions.ts';
import { cleanSearchTerm } from './search-logic.ts';

const { t } = useI18n();
const iApi = inject('iApi') as InstanceAPI;
const geosearchStore = useGeosearchStore();

defineProps({
    panel: {
        type: Object as PropType<PanelInstance>
    }
});

const cleanedSearchVal = computed<string>(() => cleanSearchTerm(geosearchStore.searchVal));
const searchResults = computed<Array<SearchResultItem>>(() => geosearchStore.filteredResults);
const loadingResults = computed<boolean>(() => geosearchStore.loadingResults);
const failedService = computed<boolean>(() => geosearchStore.failedService);

// zoom in to a clicked result
const zoomIn = async (result: SearchResultItem): Promise<void> => {
    const zoom = new Polygon(
        'zoomies',
        [
            [
                [result.bbox[0], result.bbox[1]],
                [result.bbox[0], result.bbox[3]],
                [result.bbox[2], result.bbox[3]],
                [result.bbox[2], result.bbox[1]],
                [result.bbox[0], result.bbox[1]]
            ]
        ],
        SpatialReference.latLongSR(),
        true
    );
    const zoomPromise = iApi.geo.map.zoomMapTo(zoom);

    // raise event that we zoomed to zomthing.
    iApi.event.emit(GlobalEvents.GEOSEARCH_ZOOM, { zoomPromise, searchItem: toRaw(result) });
};

/**
 * Highlight the search term in each listed geosearch result
 */
const highlightSearchTerm = (sri: SearchResultItem) => {
    // wrap matched search term in results inside span with styling
    return sri.name.replace(
        new RegExp(`${geosearchStore.searchRegex}`, 'gi'),
        match => '<span class="font-bold text-blue-600">' + match + '</span>'
    );
    // add comma to new highlighted result if a province/location is provided
    //   return sri.province || sri.minorLoc ? highlightedResult + ',' : highlightedResult;
};

const locationString = (sri: SearchResultItem): string => {
    const funBrigade = [sri.minorLoc, sri.majorLoc];

    return funBrigade.filter(x => x).join(', ');
};

const sourceName = (sri: SearchResultItem): string => {
    return geosearchStore.sourceKeyToName(sri.source);
};
</script>

<style lang="scss" scoped></style>
