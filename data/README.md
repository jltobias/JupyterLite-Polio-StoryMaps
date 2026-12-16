# Data and provenance

The two downloadable CSVs contain historical U.S. reports of poliomyelitis. Their source tables are in the U.S. public domain. The project dedicates its own contributions to the transcriptions and documentation under CC0 1.0. Both files use UTF-8 and can be read without an account. The federal source tables were retrieved for verification on 15 December 2026. Their item-level rights records were checked again on 16 December 2026. [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)

## State case counts, 1956 and 1957

The state file records cases for each of the 48 states then in the Union and the District of Columbia. Each of the 49 reporting areas has one row per year. The original table lists Alaska, Hawaii and Puerto Rico separately from the national total. The CSV covers the areas included in that total. [Download the state CSV](us_state_polio_cases.csv)

| Field | Meaning |
| --- | --- |
| `state_code`, `state` | Modern two-letter postal abbreviation and full reporting-area name. |
| `year` | Calendar year, 1956 or 1957. |
| `cases` | Sum of the three reported status counts for this area and year. |
| `paralytic` | Reported cases classified as paralytic. |
| `nonparalytic` | Reported cases classified as nonparalytic. |
| `unspecified` | Reported cases with unspecified paralytic status. |

Thrupp LD, Forester HE, Brody JA. *Poliomyelitis in the United States, 1957.* Public Health Reports. June 1959, vol. 74, no. 6, pp. 535–545. Table 2, printed p. 540 (PDF p. 6), credits the National Office of Vital Statistics and its 1956 and 1957 annual reports. CDC Stacks identifies the article as public domain. This information is available free from CDC. [Original table](https://stacks.cdc.gov/view/cdc/73206/cdc_73206_DS1.pdf#page=6) · [CDC catalog and rights record](https://stacks.cdc.gov/view/cdc/73206)

**Checking the transcription.** The three case columns were checked against the scan and their sums against each of the six printed regional subtotals and the national total. A dash in a category contributes zero reported cases in that category. Kansas reported all 185 of its 1956 cases with paralytic status unspecified. Rhode Island recorded zero across all three categories for 1957. The counts reflect the diagnoses and reporting practices of the time. They measure notifications, and a larger population can generate more notifications even at the same incidence rate. [Original table and discussion of reporting](https://stacks.cdc.gov/view/cdc/73206)

| Year | Paralytic | Nonparalytic | Unspecified | All reported |
| --- | ---: | ---: | ---: | ---: |
| 1956 | 7,911 | 6,555 | 674 | 15,140 |
| 1957 | 2,499 | 2,826 | 160 | 5,485 |

## U.S. polio notifications, selected years 1940–1976

The national CSV transcribes the 21 entries in the “Polio” column of table 65 of *Health, United States, 1978*. It reports every fifth year through 1960, then every year through 1976. Each observation has `iso3` (USA), `country` (United States), `year` and `cases` (polio notifications from state health departments, all statuses combined). The 1955 count is 28,985. Its printed superscript marks the year immunization became generally available. Years omitted from the printed table have no record. [Download the national CSV](us_polio_cases.csv)

National Center for Health Statistics and National Center for Health Services Research. *Health, United States, 1978*. Hyattsville, Maryland, December 1978. DHEW publication (PHS) 78-1232. Table 65, printed p. 249 (CDC Stacks PDF p. 260), credits federal communicable-disease and vital-statistics offices. CDC publishes this report free of charge. NCHS identifies its publications as public domain except where credit lines specify third-party rights. Use of CDC data and links does not imply endorsement by CDC, ATSDR, HHS or the U.S. government. [Original table](https://stacks.cdc.gov/view/cdc/52070/cdc_52070_DS1.pdf#page=260) · [CDC Stacks item and public-domain record](https://stacks.cdc.gov/view/cdc/52070) · [NCHS citation and reuse](https://www.cdc.gov/nchs/products/citations.htm) · [CDC agency-material terms](https://www.cdc.gov/other/agencymaterials.html)

## International data at their publishers

- **World Health Organization, Global Health Observatory.** The poliomyelitis indicator provides a table of reported cases and a separate measure for laboratory-confirmed wild poliovirus type 1 cases. Check the indicator definition and geography when comparing counts. WHO publishes its own data-use terms. [WHO indicator](https://www.who.int/data/gho/data/indicators/indicator-details/GHO/poliomyelitis---number-of-reported-cases) · [WHO data terms](https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions)
- **WHO and Our World in Data.** *Reported cases of paralytic polio* combines WHO historical and surveillance data, processed by Our World in Data, including counts from reporting countries and the Global Polio Eradication Initiative. OWID identifies the underlying WHO datasets as CC BY-NC-SA 3.0 IGO. [International chart and download](https://ourworldindata.org/grapher/the-number-of-reported-paralytic-polio-cases) · [Indicator metadata](https://api.ourworldindata.org/v1/indicators/899493.metadata.json) · [Source license](https://creativecommons.org/licenses/by-nc-sa/3.0/igo/)
- **WorldPop, University of Southampton, and GRID3.** Nnanatu CC, Gadiaga A, Abbott TJ, Chamberlain H, Lazar AN, Tatem AJ (2025). *Modelled gridded population estimates for Nigeria 2025, version 3.0*. This Gates Foundation-funded release supplies population denominators. The publisher uses CC BY 4.0. [Dataset and citation](https://doi.org/10.5258/SOTON/WP00782) · [GRID3 publisher catalog](https://grid3.org/geospatial-data-nigeria) · [Methods and rights](https://data.worldpop.org/repo/wopr/NGA/population/v3.0/NGA_population_v3_0_README.pdf)
