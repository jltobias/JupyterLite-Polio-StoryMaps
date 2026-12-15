# Reading a microplan

Two maps of the same district lie on a table. One has a settlement marked beside a river. The other places the same name on the opposite bank. A reviewer who knows the crossing can help resolve whether the maps refer to the same place. Until then, assigning both entries a population could count the same people twice. This example illustrates a question at the heart of field validation in WHO’s microplanning guide. [WHO, *Best practices in microplanning for polio eradication*, 2018](https://polioeradication.org/wp-content/uploads/2018/12/Best-practices-in-mircoplanning-for-polio-eradication.pdf)

## A name, a boundary and a date

In the atlas, the map joins a historical state name to a contemporary boundary using a standard postal code. A name change can leave an area intact. A boundary change can move people between two reporting areas while both names stay the same. The WHO–UNICEF COVAX GIS Working Group’s handbook discusses checking the quality and currency of the underlying geographic lists and spatial data. [*Geo-enabled Microplanning Handbook*, section 6.6.2](https://sites.google.com/view/covid19giswg/geo-enabled-microplanning)

| Ask the reviewer | Look for in the historical map |
| --- | --- |
| What event did this row count? | The original federal table splits reported polio cases into paralytic, nonparalytic and unspecified classifications. |
| Which area did the publisher include? | The two-year state extract follows the report’s contiguous 48 states and the District of Columbia. |
| Which information came from the mapmaker? | The outlines locate the reporting areas. The edition of the boundaries and the observation year describe different parts of the map. |

## A denominator has a date

A statewide case count and a statewide population can be divided only after checking whom and when each figure covers. A later population estimate may describe different boundaries or a changed population. GRID3’s Nigeria dataset provides an example to inspect. Open its methods and identify the year, unit, geographic coverage and how the population was estimated. Consider which of those details you would need before quoting a rate in a map caption. [WorldPop and GRID3, Nigeria population estimates](https://doi.org/10.5258/SOTON/WP00782)

**Try it.** Pick a state in the [mapping notebook](notebooks/02-mapping-the-record.ipynb) and write a caption for its reported cases. Then write down the additional source you would need to express those cases per 100,000 residents. What year and geographic area should that source describe?

The guides and GRID3 dataset are external reading under their publishers’ terms. This chapter’s original text is available under CC0. [Project reuse guide](https://github.com/jltobias/JupyterLite-Polio-StoryMaps/blob/main/REUSE.md)
