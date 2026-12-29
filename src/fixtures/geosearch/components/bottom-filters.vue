<template>
    <div class="rv-geosearch-bottom-filters">
        <div class="bg-white">
            <label class="ml-8 cursor-pointer font-normal"
                ><input
                    type="checkbox"
                    class="border-2 mx-8 border-gray-600 cursor-pointer"
                    :checked="filterByExtent"
                    @change="updateExtentFilter(($event.target as HTMLInputElement).checked)"
                    @keypress.enter.prevent
                />{{ t('geosearch.visible') }}</label
            >
        </div>
    </div>
</template>

<script setup lang="ts">
import { GlobalEvents } from '@/api/internal';
import type { InstanceAPI } from '@/api/internal';
import type { Extent } from '@/geo/api';
import { useGeosearchStore } from '../store';
import { debounce } from 'es-toolkit/function';

import { computed, inject, onBeforeUnmount, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const iApi = inject('iApi') as InstanceAPI;
const geosearchStore = useGeosearchStore();

const filterByExtent = computed<boolean>(() => geosearchStore.filterByExtent);

/**
 * Handles when user moves map
 */
const onMapExtentChange = debounce((newExtent: Extent) => {
    if (filterByExtent.value) {
        latLongExtent(newExtent).then((e: Extent) => {
            geosearchStore.setMapExtent(e);
        });
    }
}, 300);

// Computes the extent information.
const latLongExtent = async (ext: Extent): Promise<Extent> => {
    if (ext.sr.wkid === 4326) {
        return ext;
    } else {
        return iApi.geo.proj.projectGeometry(4326, ext) as Promise<Extent>;
    }
};

/**
 * Called when the checkbox is pressed. Updates the geosearch extent.
 */
const updateExtentFilter = (visible: boolean): void => {
    geosearchStore.setMapExtentCheckbox(visible);

    if (visible) {
        latLongExtent(iApi.geo.map.getExtent()).then(e => {
            geosearchStore.setMapExtent(e);
        });
    }
};

onMounted(() => {
    iApi.event.on(GlobalEvents.MAP_EXTENTCHANGE, onMapExtentChange, 'geosearch_map_extent');
});

/**
 * This is called while the component is still functional right before everything is removed.
 */
onBeforeUnmount(() => {
    iApi.event.off('geosearch_map_extent');
});
</script>

<style></style>
