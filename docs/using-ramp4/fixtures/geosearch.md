# Geosearch

The Geosearch component is contained inside a panel in the application. Geosearch makes use of the NRCan [GeoLocator API](https://natural-resources.canada.ca/maps-tools-publications/satellite-elevation-air-photos/geolocation-service).

## Component Breakdown

The Geosearch component can be broken down into multiple parts: search bar, Geosearch filters, and a list of returned Geosearch results.

### Geosearch Bar:

In the header of the Geosearch panel, there is a search bar which allows users to search for various locations in Canada using any of the supported search types mentioned below. To the right of the search bar is the usual pin and close panel buttons.

![](/geosearch-search.png)

#### Supported Search Types

**Keyword search**: Type any keyword into Geosearch to display a list of results that contains the keyword.
- each search result consists of: location name (with search keyword highlighted), surrounding area and province (if available), a category (lake, city, town, etc.), and the source of the result.
- click on any individual result to zoom the map the result location

**FSA search**: A **forward sortation area (FSA)** is a way to designate a geographical area based on the first three characters in a Canadian postal code. All postal codes that start with the same three characters are considered an **FSA**.
- example: type in **M3H**

**Latitude/Longitude search**: Search using lat/long coordinates to display a list of results in the vicinity of that map point.
- lat/long search recognizes spaces, commas, semicolons, or vertical bars (|) to separate the co-ordinates
- example: type in **54.3733, -91.7417**

**NTS search**: **National Topographic System (NTS)** is a system used for providing general topographic maps of the country, producing details on landforms, lakes/rivers, forests, roads and railways, etc.
- the NTS is split into three major zones: "Southern zone" - latitudes between 40°N and 68°N, "Arctic zone" - latitudes between 68°N and 80°N, and the "High Arctic zone" - latitudes between 80°N and 88°N
- an NTS map number consists of a string containing a number identifying a map sheet, a letter identifying a map area, and a number identifying the scale map sheet
- example: type in **030M13**

### Geosearch Filters:

The row of options immediately below the search bar contains two dropdown boxes that allow you to filter the search results by their **province** (Alberta, British Columbia, Ontario, etc.) and/or **source** (Geonames, OpenStreetMap, etc.). To the right of these two filters is a **Clear Filters** button, which clears all existing selected filter options.

![](/geosearch-top-filters.png)

Near the bottom of the Geosearch panel, there is a checkbox labeled **visible on map**. Checking this box will filter the results to only show locations that are visible in the current map extent. Moving the map around or zooming in/out with this box selected will be reflected by updating the results to display locations within the new map extent.

![](/geosearch-bottom-filters.png)

### Geosearch Results:

When searching for a location, a list of matched results with all appropriate filters applied (map extent, province, source) will be displayed. This takes up the main body of the Geosearch panel. If no matching results are found, then a message will appear in place of the results to inform the users.

![](/geosearch-results.png)

## Configuration

For a migration guide from older geosearch configurations (pre `v4.24.0`), see the [version 4.24.0 release notes](https://github.com/ramp4-pcar4/ramp4-pcar4/releases/tag/v4.24.0).

The Geosearch panel has multiple options that can be adjusted through the configuration file. Though the Geosearch fixture is designed with the GeoLocation API in mind, an alternate url can be defined via the `serviceUrl` property. The service will be expected to have the same API input/outputs as GeoLocation.


A `settings` object enables additional fixture customization:

- `sortOrder: string[]`, order search results based on category names, where missing names have the lowest sort priority
- `serviceSources: string[]`, restrict what service sources may be shown in the results. An empty array will cause the GeoLocation API to not be used. All sources are used if the property is not defined. Valid values:  `geonames`, `nominatim`, `locate`, `fsa`, `nts`, `latlon`.


### Custom Sources

Arrays of custom results can be defined on the config using the `customSources` array property. Each definition will have a category name (as `catName`), a source name (as `sourceName`), and an array of result objects with the following properties:

- `name: string`, the result name.
- `prov: string`, the province abbreviation (e.g. `ON`, `BC`).
- `bbox: number[]`, the bounding box of the result in Lat/Lon. Define box edges as lower lon, lower lat, upper lon, upper lat.


An example of a configured Geosearch fixture is below

```js
geosearch: {
    settings: {        
        sortOrder: ['Hamlet', 'Town', 'City'],
        serviceSources: [ `geonames`, `locate`, `fsa`, `latlon`]
    },
    customSources: [
        {
            catName: 'Pizza',
            sourceName: 'Food List',
            data: [
                {
                    name: 'Grouse Pizza',
                    prov: 'ON',
                    bbox: [-79.47, 43.78, -79.46, 43.79]
                },
                {
                    name: 'Greasy Slice',
                    prov: 'ON',
                    bbox: [-76.77, 44.42, -76.76, 44.43]
                }
            ]
        }
    ]

}
```

