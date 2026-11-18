<template>
    <div class="rv-geosearch-top-filters sm:flex items-center w-full ml-8 mb-14">
        <div class="w-fit inline-block sm:w-1/2 h-26 mb-8 sm:mb-0 pr-16 sm:pr-0">
            <select
                class="border-b border-b-gray-600 w-full h-full py-0 cursor-pointer"
                :value="queryParams.province"
                :aria-label="t('geosearch.filters.province')"
                v-on:change="setProvince(($event.target as HTMLSelectElement).value as ProvCode)"
                v-truncate
            >
                <option value="" disabled hidden v-truncate>
                    {{ t('geosearch.filters.province') }}
                </option>
                <option v-for="province in provinces" v-bind:key="province.code" :value="province.code" v-truncate>
                    {{ province.name }}
                </option>
            </select>
        </div>
        <div class="sm:w-1/2 h-26 sm:mx-16 flex">
            <select
                class="border-b border-b-gray-600 w-full h-full py-0 cursor-pointer max-w-150"
                :value="queryParams.source"
                :aria-label="t('geosearch.filters.source')"
                v-on:change="setSource(($event.target as HTMLSelectElement).value as SourceKey)"
                v-truncate
            >
                <option value="" disabled hidden>
                    {{ t('geosearch.filters.source') }}
                </option>
                <option v-for="s in sources" :key="s.code" :value="s.code" v-truncate>
                    {{ s.name }}
                </option>
            </select>
            <button
                type="button"
                class="text-gray-500 w-1/8 h-24 pl-8 pr-16 sm:pr-8 hover:text-black disabled:cursor-default disabled:text-gray-400"
                :disabled="queryParams.source === '..' && queryParams.province === '..'"
                v-on:click="clearFilters"
                :content="t('geosearch.filters.clear')"
                :aria-label="t('geosearch.filters.clear')"
                v-tippy="{ placement: 'bottom' }"
            >
                <div class="rv-geosearch-icon">
                    <svg class="fill-current w-18 h-18" viewBox="0 0 23 21">
                        <path
                            d="M 14.7574,20.8284L 17.6036,17.9822L 14.7574,15.1716L 16.1716,13.7574L 19.0178,16.568L 21.8284,13.7574L 23.2426,15.1716L 20.432,17.9822L 23.2426,20.8284L 21.8284,22.2426L 19.0178,19.3964L 16.1716,22.2426L 14.7574,20.8284 Z M 2,2L 19.9888,2.00001L 20,2.00001L 20,2.01122L 20,3.99999L 19.9207,3.99999L 13,10.9207L 13,22.909L 8.99999,18.909L 8.99999,10.906L 2.09405,3.99999L 2,3.99999L 2,2 Z "
                        />
                    </svg>
                </div>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { useGeosearchStore } from '../store';
import { useI18n } from 'vue-i18n';
import type { QueryFilters } from '../definitions';
import type { ProvCode, ProvinceInfo, SourceInfo, SourceKey } from '../dov-tools';

const { t } = useI18n();

const geosearchStore = useGeosearchStore();

const provinces = computed<Array<ProvinceInfo>>(() => geosearchStore.provinceList);
const sources = computed<Array<SourceInfo>>(() => geosearchStore.sourceList);

const queryParams = computed<QueryFilters>(() => geosearchStore.queryParams as QueryFilters);

const setProvince = (province: ProvCode) => geosearchStore.setProvince(province);
const setSource = (source: SourceKey) => geosearchStore.setSource(source);

// Called when the `clear filters` button is clicked. Clears province and type filters.
const clearFilters = () => {
    geosearchStore.clearProvSourceFilters();
};
</script>

<style lang="scss" scoped></style>
