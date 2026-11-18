import { FixtureInstance } from '@/api/internal';
import type { QueryFilters, QueryResponse } from '../definitions';
import type { SourceKey } from '../dov-tools';
import { cleanSearchTerm, filterResults, searchOrchestrator } from '../search-logic';
import { SpatialReference, type Extent } from '@/geo/api';
import { useGeosearchStore } from '../store';

interface ExternalQueryFilter {
    extent?: Extent;

    onMap?: boolean;

    // indicates global ban on sources. act as if they dont exist
    sources?: Array<SourceKey>;
}

export class GeosearchAPI extends FixtureInstance {
    /**
     * Runs a search independent of what is on the screen (with exception of map extent if that option is activated)
     * @param searchTerm
     * @param filter
     * @returns
     */
    async isolatedSearch(searchTerm: string, filter: ExternalQueryFilter = {}): Promise<QueryResponse> {
        const iApi = this.$iApi;
        const cleanTerm = cleanSearchTerm(searchTerm);

        let goodExtent: Extent | undefined = filter.extent;

        if (filter.onMap) {
            goodExtent = iApi.geo.map.getExtent();
        }

        if (goodExtent) {
            if (!goodExtent.sr.isEqual(SpatialReference.latLongSR())) {
                goodExtent = await iApi.geo.proj.projectExtent(SpatialReference.latLongSR(), goodExtent);
            }
        }

        const internalFilter: QueryFilters = {
            extent: goodExtent
        };

        const rawResult = await searchOrchestrator(cleanTerm, useGeosearchStore(this.$vApp.$pinia), filter.sources);

        const filteredResult = filterResults(internalFilter, rawResult.results);

        return {
            results: filteredResult,
            serverFailed: rawResult.serverFailed
        };
    }

    // TODO
    // potential other additions:
    // - a setSearchTerm that injects new text into the panel (works by updating the search term in the store)
    // - a getResults that returns the cached result that is on-screen.
    //   - could have flag for all or filtered.
    //   - could make fancy logic to use the "loading" flag in the store as a promise blocker/unblocker
    // - add a custom source
}
