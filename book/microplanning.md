# Reading a microplan

Imagine a reviewer looking at two maps of the same area. One uses last year's boundaries, the other this year's list of place names. A change in the number of shaded areas could come entirely from the way the lists were matched. The reader needs the dates and geographic identifiers before interpreting the change.

## Three questions to carry from the atlas

| Question | How the atlas answers it |
| --- | --- |
| What does one number count? | One country's reported cases of paralytic polio during a calendar year. The global curve uses the publisher's world series. |
| When does the geography apply? | The mapping notebook overlays historical counts on a single Natural Earth boundary edition. Its legend and accompanying text identify the year of the observations and the boundary source. |
| What does a grey place mean? | The notebook counts unmatched records and gives boundaries without a matching count their own legend entry. A zero in the published series has its own colour. |

The WHO–UNICEF COVAX GIS Working Group's *Geo-enabled Microplanning Handbook* discusses how to assess lists of geographic features, statistical series and spatial data together. Its section 6.6.2 (pp. 61–80) asks readers to examine when a source was collected, whether records are complete, and how quality findings will be documented. An identifier can survive a spelling change, while a boundary change can still alter what the identifier represents. [Working group and handbook](https://sites.google.com/view/covid19giswg/geo-enabled-microplanning)

## A denominator has a date

The 2025 WorldPop Nigeria release gives **237,345,980** as its modelled national population, and **237,527,782** after scaling to the United Nations World Population Prospects projection. Both numbers describe the same country and year. The difference reflects the estimation method. The case series in this atlas ends in 2023, so neither 2025 figure supplies a same-year denominator. A rate for an earlier year requires a population estimate for that year with matching geography and age coverage. [WorldPop data and attribution](https://doi.org/10.5258/SOTON/WP00782) · [Publisher's methods](https://data.worldpop.org/repo/wopr/NGA/population/v3.0/NGA_population_v3_0_README.pdf)

## Where a field map begins

WHO's *Best practices in microplanning for polio eradication* (2018) describes field validation as part of the planning cycle. People familiar with an area can compare a draft map with their experience and bring corrections back to the planning team. A national annual count alone cannot tell a reader how many children were offered vaccination in a particular neighbourhood. Answering that question requires locally validated records, a relevant population denominator and a defined period. [WHO, 2018, “Field validation of the microplan”](https://polioeradication.org/wp-content/uploads/2018/12/Best-practices-in-mircoplanning-for-polio-eradication.pdf)

**Try it.** Revisit the map notebook and write a one-sentence caption for a grey country. Include the year, the reason for the grey fill, and one question you would take back to the data publisher. Repeat for a country with a recorded zero. What evidence would you need to make a claim about vaccination coverage in either place?
