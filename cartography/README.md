# Sources for the atlas and locator maps

The dots on the tour locate places mentioned in the 1789–2026 timeline. The state atlas shows U.S. poliomyelitis reports from 1956 and 1957. The contributors prepared both map presentations in December 2026 using later geographic sources. A boundary marks a modern reporting-area outline or supplies geographic context. Zooming in does not add local detail to the underlying maps. [Case definitions and territorial coverage](../data/README.md)

Made with Natural Earth. Natural Earth identifies Tom Patterson and Nathaniel Vaughn Kelso as principal contributors and places all versions of its vector and raster maps in the public domain. The original files below are freely downloadable. Source records checked 16 December 2026. [Natural Earth contributors and reuse terms](https://www.naturalearthdata.com/about/terms-of-use/)

## Vector maps

Natural Earth published the three GeoJSON inputs in its **v5.1.2 release on 13 May 2022**. The scale in each title is the original compilation scale. All coordinates below are longitude and latitude in decimal degrees. [Tagged vector release](https://github.com/nvkelso/natural-earth-vector/releases/tag/v5.1.2)

| Shipped file | Exact Natural Earth source | How the project prepared and uses it |
| --- | --- | --- |
| [U.S. states and D.C.](../storymap/us-states.geojson) | **1:50 million Admin 1 – States, Provinces.** [File record](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_admin_1_states_provinces.geojson) · [Download GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_1_states_provinces.geojson) | Selected 51 features with `adm0_a3 = USA`, kept `postal`, `name` and the source’s `longitude` and `latitude` label points, and rounded boundary coordinates to four decimal places. The atlas joins 49 reporting areas by postal code. Alaska and Hawaii were territories in 1956–57 and appear hatched. |
| [World countries](https://github.com/jltobias/JupyterLite-Polio-StoryMaps/blob/main/storymap/countries.geojson) | **1:110 million Admin 0 – Countries.** [File record](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_admin_0_countries.geojson) · [Download GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_admin_0_countries.geojson) | Kept all 177 features, English names (`NAME_EN`), country codes (`ISO_A3_EH`, with the source’s `-99` recorded as null), and label points (`LABEL_X`, `LABEL_Y`). Rounded geometry and label coordinates to three decimal places. Supplies country labels for the tour and a land backdrop for the globe. |
| [Land borders](https://github.com/jltobias/JupyterLite-Polio-StoryMaps/blob/main/storymap/land-borders.geojson) | **1:50 million Admin 0 – Boundary Lines, Land.** [File record](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_admin_0_boundary_lines_land.geojson) · [Download GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_boundary_lines_land.geojson) | Kept the 390 line features, removed attributes, rounded coordinates to three decimal places and removed adjacent duplicate positions after rounding. Supplies the international land-border overlay in the tour. |

## Shaded relief

Natural Earth’s *1:50 million Gray Earth with Shaded Relief, Hypsography, and Flat Water* provides the tour background. Natural Earth credits Daniel Huffman for the regionally equalized hypsography. The product page, dated 4 November 2012, lists version **3.2.0**. Inside the downloadable archive, `GRAY_50M_SR_W.VERSION.txt` reads **2.0.0**. The checksums below identify the exact bytes reviewed. [Publisher’s item record](https://www.naturalearthdata.com/downloads/50m-gray-earth/50m-gray-earth-with-shaded-relief-and-water/) · [Download the original ZIP](https://naturalearth.s3.amazonaws.com/50m_raster/GRAY_50M_SR_W.zip)

The source image is `GRAY_50M_SR_W.tif`, a 10,800 × 5,400 grayscale raster with 1/30° pixels. Its accompanying world file is `GRAY_50M_SR_W.tfw`. The project reprojected the raster to Web Mercator, tinted the land and water, and encoded a 4,096 × 4,096 WebP. The locator displays it between approximately 85.0511° S and 85.0511° N. [Project relief image](https://github.com/jltobias/JupyterLite-Polio-StoryMaps/blob/main/assets/tour-basemap.webp)

## Identifying an original download

These SHA-256 digests apply to the publisher’s file bytes before the project transformations. For the TIFF, compare the extracted member. For the GeoJSON files, download the raw file rather than the GitHub HTML preview.

| Original file | SHA-256 |
| --- | --- |
| `ne_50m_admin_1_states_provinces.geojson` | `69a0e06e640b2d505858ae1cb63034e4677f3000b35a98e16312932b98c426b9` |
| `ne_110m_admin_0_countries.geojson` | `6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f` |
| `ne_50m_admin_0_boundary_lines_land.geojson` | `2faac4f6b34386f3d21b6e018cf151f241f00e5c936d44dd17d7d9bfb147fa48` |
| `GRAY_50M_SR_W.zip` | `25230eaa5c82c9e913b9acede197e29e575817e36df9925231c1a1b92a101d8c` |
| `GRAY_50M_SR_W.tif` | `bdd1b704f5bedb83358258e8b052900844ae5f6032861f2e2d6159434d6a2440` |
