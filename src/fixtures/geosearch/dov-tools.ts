// logic for working with the category and province values
// note: this file was a lot bigger. removing hardcoded categories / category filter, and the need to have provice methods tied to the store language
//       means this is now just a place to plop some data and not have it hogging space in modules with logic

import { zip } from 'es-toolkit';

const provCodes = [
    '..',
    'AB',
    'BC',
    'IW',
    'MB',
    'NB',
    'NL',
    'NS',
    'NT',
    'NU',
    'ON',
    'PE',
    'QC',
    'SK',
    'UF',
    'YT'
] as const;

export type ProvCode = (typeof provCodes)[number];

const provEn = [
    '...',
    'Alberta',
    'British Columbia',
    'International Waters',
    'Manitoba',
    'New Brunswick',
    'Newfoundland and Labrador',
    'Nova Scotia',
    'Northwest Territories',
    'Nunavut',
    'Ontario',
    'Prince Edward Island',
    'Quebec',
    'Saskatchewan',
    'Undersea Feature',
    'Yukon'
];
const provFr = [
    '...',
    'Alberta',
    'Colombie-Britannique',
    'Eaux internationales',
    'Manitoba',
    'Nouveau-Brunswick',
    'Terre-Neuve-et-Labrador',
    'Nouvelle-Écosse',
    'Territoires du Nord-Ouest',
    'Nunavut',
    'Ontario',
    'Île-du-Prince-Édouard',
    'Québec',
    'Saskatchewan',
    'Entité sous-marine',
    'Yukon'
];

export const fsaToProvLookup: { [key: string]: ProvCode } = {
    A: 'NL',
    B: 'NS',
    C: 'PE',
    E: 'NB',
    G: 'QC',
    H: 'QC',
    J: 'QC',
    K: 'ON',
    L: 'ON',
    M: 'ON',
    N: 'ON',
    P: 'ON',
    R: 'MB',
    S: 'SK',
    T: 'AB',
    V: 'BC',
    Y: 'YT'

    //  X: NT / NU
    // this split was not working (nothing would actually show on screen)
    // fsaToProvince() is now handling X in a custom manner
};

/**
 * Source of the result. Matches the keys param values on the geolocator api, except for 'latlon'.
 * Note that custom sources can add more keys (happens at runtime, no typecheck)
 */
const sourceKeys = ['..', 'geonames', 'nominatim', 'locate', 'fsa', 'nts', 'latlon'] as const;

export type SourceKey = (typeof sourceKeys)[number];

// TODO change FSA & NTS to be full names? They look kinda weird nestled in the long names. But long names hog more space in primary result list.
//      and NTS is like 44 characters long in French.
//      Alternate, condense the long names. "Names", "OSM", "GeoLoc"
const sourceEn = ['...', 'Geographical Names', 'OpenStreetMap', 'NRCan Geolocation', 'FSA', 'NTS', 'Lat/Lon'];

const sourceFr = ['...', 'Noms géographiques', 'OpenStreetMap', 'RNCan géolocalisation', 'RTA', 'SNRC', 'Lat/Lon'];

export interface ProvinceInfo {
    /**
     * code string
     */
    code: ProvCode;

    /**
     * Full name
     */
    name: string;
}

export interface SourceInfo {
    /**
     * code string (key)
     */
    code: SourceKey;

    /**
     * Full name
     */
    name: string;
}

/**
 * A structure for storing two variants of the same thing, one for each language
 */
interface LangLookup<T> {
    en: T;
    fr: T;
}

function langPairMaker<T>(abbrArray: ReadonlyArray<T>, nameArray: Array<string>): Array<any> {
    return zip(abbrArray, nameArray).map(p => ({
        code: p[0],
        name: p[1]
    }));
}

export const provinceData: LangLookup<Array<ProvinceInfo>> = {
    en: langPairMaker(provCodes, provEn),
    fr: langPairMaker(provCodes, provFr)
};

export const sourceNameData: LangLookup<Array<SourceInfo>> = {
    en: langPairMaker(sourceKeys, sourceEn),
    fr: langPairMaker(sourceKeys, sourceFr)
};
