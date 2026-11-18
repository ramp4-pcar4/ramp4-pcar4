import type { Extent } from '@/geo/api';
import type { ProvCode, ProvinceInfo, SourceKey } from './dov-tools';

/**
 * FSA / NTS / Name / LatLon
 */
export type FlavourKey = 'fsa' | 'nts' | 'nme' | 'llg';

/**
 * In latlon.  [lower lon, lower lat, upper lon, upper lat]
 */
export type BoundingBox = [number, number, number, number];

/**
 * Extra info about a search term (what the user typed)
 */
export interface SearchTermMetadata {
    /**
     * Genereal flavour of the search term (if it aligns with one of our special categories)
     */
    flav: FlavourKey;

    /**
     * The term with any parsing based on special formats
     */
    parsedTerm: string;

    /**
     * The lat of search term as a number, if the term was a lat/lon.  Zero otherwise.
     */
    lat: number;

    /**
     * The lon of search term as a number, if the term was a lat/lon.  Zero otherwise.
     */
    lon: number;
}

/**
 * This is the NrCan / Geogratis service named "geolocator", not the geolocator thing on the browser that doxxes your location.
 */
export interface GeoLocatorServiceResult {
    key: SourceKey;

    /**
     * This can be a comma delimited thing of "Name, Near Location, Larger Location"
     */
    name: string;

    /**
     * Full name, in language of request
     */
    province: string;

    /**
     * In language of request, can be blank
     */
    category: string;

    lat: number;

    lng: number;

    bbox: BoundingBox | null;

    /**
     * Not using these, they seem to vary wildly based on the key of the record
     */
    tag: Array<string> | null;
}

export interface CustomSearchData {
    name: string;

    bbox: BoundingBox;

    prov: ProvCode;
}

/**
 * Custom geosearch search source structure
 *
 * @interface CustomSearchSource
 * @property {String} code Unique code identifier for the type
 * @property {String} catName Category name for the type
 * @property {(term: string) => Promise<SearchResultItem[]>} onSearch Function that searches by a term and returns matching results
 */

export interface CustomSearchSource {
    /**
     * Category name
     */
    catName: string;

    /**
     * visible name of this source. Will use category name if missing
     */
    sourceName: string;

    /**
     * Searchable data
     */
    data: Array<CustomSearchData>;

    /**
     * Returns results that match the regex
     */
    onSearch: (regex: RegExp) => Promise<SearchResultItem[]>;
}

/**
 * Individual search result thing
 */
export interface SearchResultItem {
    /**
     * Primary display name
     */
    name: string;

    /**
     * What shows on the second line.
     */
    category: string;

    /**
     * Bounding box to zoom to, in Latlon
     */
    bbox: BoundingBox;

    /**
     * Latitude value
     */
    lat: number;

    /**
     * Longitude value
     */
    lon: number;

    /**
     * What the source of this entry was
     */
    flav: FlavourKey;

    /**
     * Origin of the result
     */
    source: SourceKey;

    /**
     * Location name of the local area the result is situated in. Typically only present in openstreetmap results
     */
    minorLoc?: string;

    /**
     * Location name of larger area the result is situated in.
     */

    majorLoc?: string; // this used to be .location.city

    /**
     * Province information object
     */
    province?: ProvinceInfo;

    /**
     * Match order. -1 if result name matches the search regex (i.e. very good hit).  1 if it does not.
     */
    mOrder: number;

    /**
     * RAMP order. Major buckets of sorting (special results, config category sort)
     * Lower number appears higher in the list
     */
    rOrder: number;

    /**
     * Levenshtein order. Dictates order within a RAMP order bucket.
     * Lower number appears higher in the list
     */
    lOrder: number;
}

/**
 * Result collection of stuff
 */
export interface QueryResponse {
    /**
     * If our server call failed
     */
    serverFailed: boolean;

    /**
     * Results list
     */
    results: Array<SearchResultItem>;

    /**
     * String form of a regex that will match the search term, accommodating accent characters and omitting forbidden characters
     */
    termRegex: string;
}

/**
 * Additional filters for a query
 */
export interface QueryFilters {
    /**
     * Filter a specific source
     */
    source?: SourceKey;
    province?: ProvCode;

    /**
     * Filter results to this extent.
     */
    extent?: Extent;
}

export interface GeoSearchConfig {
    /**
     * Url override
     */
    serviceUrl?: string;

    /**
     * Custom search sources
     */
    customSources?: Array<CustomSearchSource>;

    settings?: {
        /**
         * Restrict sources from the server.
         */
        serviceSources?: Array<SourceKey>;

        /**
         * Prioritized sort order of categories. Needs to be the name, not old codes.
         * Things not in the list will come after things in the list.
         * If monolingual config, put both languages in zippered order.  ["Lake", "Lac", "Road", "Rue"]
         */
        sortOrder: Array<string>;
    };
}
