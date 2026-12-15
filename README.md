# Polio in place and time

![Hands unfolding a world map beside a vaccine carrier and field notebook.](assets/polio-atlas-cover.jpg)

**[Start the historical StoryMap](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/) · [Historical data tables](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/tables.html) · [2D case atlas](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/?year=1956#atlas) · [3D columns](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/?year=1956&view=columns#atlas) · [Interactive globe](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/?year=1957&view=globe#atlas)**

Start in London in 1789 with the title page of Michael Underwood’s treatise. Follow 17 stops through the 1916 New York epidemic, the Salk vaccine trials, regional eradication milestones and a January 2026 bulletin from the Western Pacific. Each stop has a shareable link and cites its historical sources. [New York in 1916](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/#stop-epidemic) · [Salk vaccine trials](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/#stop-salk)

The U.S. case atlas opens one of the federal reports from the early vaccine years. The 48 states then in the Union and the District of Columbia reported **15,140 poliomyelitis cases in 1956** and **5,485 in 1957**. Switch years on the map or use the historical tables to see how each area classified its reports. The national table puts those two years in context with 21 observations from 1940–1976. [State and district reports](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/tables.html?series=us-states&year=1956) · [National historical table](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/storymap/tables.html?series=us-notifications)

**Reuse.** Original stories, notebooks, chart designs, code and artwork carry a CC0 1.0 public-domain dedication for the rights the contributors hold. Bundled datasets, map layers and archival images are CC0 or verified public domain. The source records identify U.S.-specific public-domain determinations. Third-party software retains its own licenses. [Reuse guide by asset](REUSE.md) · [Project dedication](LICENSE) · [CC0 legal code](LICENSES/CC0-1.0.txt)

## Read the book or run the notebooks

The Jupyter Book presents the saved figures, code and readings on microplanning and surveillance bulletins. JupyterLite opens the same notebooks and data in your browser. Choose **Run → Run All Cells**. The first run downloads the Python runtime and plotting packages. [Read the Jupyter Book](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/book/) · [Open JupyterLite Lab](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/lite/lab/index.html)

| Notebook | What to explore |
| --- | --- |
| [Reading the curve](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/lite/lab/index.html?path=notebooks/01-reading-the-curve.ipynb) | Zoom in on the national series from 1960 through 1976. How different does a change look when expressed as a count or a percentage? |
| [Mapping the record](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/lite/lab/index.html?path=notebooks/02-mapping-the-record.ipynb) | Compare 1956 and 1957 side by side. Follow one state across both maps and inspect its paralytic, nonparalytic and unspecified reports. |
| [A page from the vaccine era](https://jltobias.github.io/JupyterLite-Polio-StoryMaps/lite/lab/index.html?path=notebooks/03-us-vaccine-era.ipynb) | Return to the printed yearbook. See why the highest observed value and the missing years both matter when describing the vaccine era. |

## Data sources and attribution

| Bundled material | Source and reuse |
| --- | --- |
| [National reports, 1940–1976](data/us_polio_cases.csv) | National Center for Health Statistics and National Center for Health Services Research. *Health, United States, 1978*. DHEW (PHS) 78-1232, table 65, p. 249. Selected U.S. notifications transcribed from the polio column. U.S. public domain. The table is available free from CDC. Use implies no government endorsement. [Original table](https://stacks.cdc.gov/view/cdc/52070/cdc_52070_DS1.pdf#page=260) · [NCHS citation policy](https://www.cdc.gov/nchs/products/citations.htm) |
| [State and district reports, 1956–1957](data/us_state_polio_cases.csv) | Thrupp LD, Forester HE, Brody JA. *Poliomyelitis in the United States, 1957*. Public Health Reports 74(6), 1959, pp. 535–545, table 2, p. 540. Source credited to the National Office of Vital Statistics. U.S. public domain, as marked by CDC Stacks. The 98 rows reproduce the national coverage of that table. [Original table](https://stacks.cdc.gov/view/cdc/73206/cdc_73206_DS1.pdf#page=6) · [CDC rights record](https://stacks.cdc.gov/view/cdc/73206) |
| Boundaries and relief | Made with Natural Earth. Vector layers come from version 5.1.2. The project selected U.S. state outlines, rounded boundary coordinates and adapted the shaded relief for the tour. Modern outlines apply to both case years. All four layers are public domain. [1:50m states and provinces](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_admin_1_states_provinces.geojson) · [1:110m countries](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_admin_0_countries.geojson) · [1:50m land borders](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_50m_admin_0_boundary_lines_land.geojson) · [1:50m Gray Earth raster](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/) · [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/) |

The data guide gives field definitions, how the published totals were checked and which territories the state table covers. [Data and provenance](data/README.md)

## Archival images and original artwork

| Tour stop | Creator, collection and rights |
| --- | --- |
| London, 1789 | Michael Underwood, *A Treatise on the Diseases of Children*, vol. I. Title page, Wellcome Collection, Public Domain Mark. [Collection record](https://wellcomecollection.org/works/eufyy5ts/items?canvas=7) |
| Heine’s study, 1840 | Christian Pfann, portrait of Jakob Heine, 1856. Public-domain lithograph. [Scan and rights record](https://commons.wikimedia.org/wiki/File:Jakob_Heine.jpg) |
| New York, 1916 | Department of Health of New York City, chart of reported poliomyelitis cases and deaths, 1916. U.S. public domain. [Original chart](https://commons.wikimedia.org/wiki/File:1916_New_York_polio_epidemic_chart.png) |
| Salk vaccine trials, 1953–1955 | Smithsonian National Museum of American History, *Salk Polio Vaccine, Saukett Strain*, object dated 1952. Gift of The National Foundation for Infantile Paralysis. Photograph NMAH-2005-2469, CC0. [Museum item and rights](https://access.si.edu/object/nmah_874831) |

The illustrated cover was generated for this project. The timeline splash is an original SVG. The 1988 Geneva stop links to Eric Bridiers’s 2011 photograph for the U.S. Mission Geneva, published under CC BY 2.0. [Archival image credits](assets/tour/README.md) · [Original artwork notes](REFERENCES.md#original-artwork-and-reuse-policy) · [Geneva photograph](https://commons.wikimedia.org/wiki/File:WHO_Director_General_Chan_and_Bill_Gates_Lead_Discussion_on_Polio_in_Geneva.jpg)

## International data and readings at their publishers

These links open the original works under each publisher’s terms.

- **WHO Global Health Observatory.** *Poliomyelitis – number of reported cases*. Consult WHO for the indicator definition, reporting years, tables and reuse terms. [WHO indicator](https://www.who.int/data/gho/data/indicators/indicator-details/GHO/poliomyelitis---number-of-reported-cases) · [Data terms](https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions)
- **WHO, GPEI and Our World in Data.** *Reported cases of paralytic polio*. OWID processes WHO historical and surveillance data, including GPEI counts. Its metadata identifies the underlying WHO datasets as CC BY-NC-SA 3.0 IGO. [International case chart and download](https://ourworldindata.org/grapher/the-number-of-reported-paralytic-polio-cases) · [Indicator metadata](https://api.ourworldindata.org/v1/indicators/899493.metadata.json)
- **WorldPop, GRID3 and Gates Foundation (BMGF).** Nnanatu CC, Gadiaga A, Abbott TJ, Chamberlain H, Lazar AN and Tatem AJ (2025). *Modelled gridded population estimates for Nigeria 2025 version 3.0*. University of Southampton, GRID3 Phase 2 Scaling, Gates Foundation grant INV-044979. CC BY 4.0. The dataset illustrates how a population denominator is constructed. The Gates Foundation’s 2011 annual letter discusses its use of WHO case data. [Population estimates](https://doi.org/10.5258/SOTON/WP00782) · [GRID3 impact report](https://grid3.org/publications/impact-report-2023-2024) · [Foundation annual letter, p. 4](https://docs.gatesfoundation.org/documents/2011-annual-letter.pdf#page=4)
- **Microplanning.** World Health Organization, *Best practices in microplanning for polio eradication* (2018), CC BY-NC-SA 3.0 IGO. WHO–UNICEF COVAX GIS Working Group, *Geo-enabled Microplanning Handbook* (2023). The book includes an original exercise on checking dates, boundaries and place names. [WHO guide via GPEI](https://polioeradication.org/wp-content/uploads/2018/12/Best-practices-in-mircoplanning-for-polio-eradication.pdf) · [Working group handbook](https://www.covid19giswg.net/geo-enabled-microplanning) · [Working group’s Google Site](https://sites.google.com/view/covid19giswg/geo-enabled-microplanning)
- **WHO Regional Office for the Western Pacific.** *Polio Bulletin*, issue no. 1, reporting cutoff 26 January 2026. The book accompanies it with questions about case reports and environmental detections. [January issue (PDF)](https://iris.who.int/server/api/core/bitstreams/21921ce5-895e-404f-b6e4-dfb3008b1423/content) · [Bulletin collection](https://www.who.int/westernpacific/publications/i/item/polio-bulletin-2026)
- **Historical milestones.** The CDC Museum, GPEI, WHO and the historical papers cited at each stop document the timeline. [CDC Museum](https://www.cdc.gov/museum/online/story-of-cdc/polio/index.html) · [GPEI chronology](https://polioeradication.org/about-polio/history-of-polio/) · [Historical bibliography](REFERENCES.md)

## Run locally

To explore the StoryMap directly from the repository, run `python -m http.server 8000 --bind 127.0.0.1` in the root and open [the local StoryMap](http://127.0.0.1:8000/storymap/). The timeline, maps and tables read their images, data and boundaries from the repository.

To build all three experiences, use Python 3.13 in a virtual environment and run these commands from the repository root.

```sh
python -m pip install -r requirements.txt
python scripts/build_site.py
python -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Open [the local atlas](http://127.0.0.1:8000/), [book](http://127.0.0.1:8000/book/) or [lab](http://127.0.0.1:8000/lite/lab/index.html). The [GitHub Actions workflow](.github/workflows/storymap-pages.yml) builds and publishes the same site on pushes to `main`.
