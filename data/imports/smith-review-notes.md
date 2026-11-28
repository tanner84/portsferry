# Smith property import review

Figure review completed November 27, 2026. Data and official geographic references refreshed November 28, 2026. The additions file has **15 records: three sources, eleven properties, and one qualified person-property connection**. Ten new properties remain unlocated. The Thomas Port 336-acre record has a named-bluff reference dot, not a tract center. A separate correction file updates two existing property locations. No individual is added or modified.

## New property evidence

| Property ID | Directly reviewed figure evidence |
|---|---|
| `PROP_CANADY_BRITTONSNECK_01` | Francis Britton; 500 acres; 1736 |
| `PROP_CANADY_BRITTONSNECK_02` | Francis Britton; 350 acres; 1736 |
| `PROP_CANADY_BRITTONSNECK_03` | Daniel Britton; no acreage shown; 1736 |
| `PROP_CANADY_BRITTONSNECK_04` | Timothy Britton; 850 acres; 1735 |
| `PROP_CANADY_BRITTONSNECK_05` | Moses Britton; 343 acres; 1736 |
| `PROP_CANADY_BRITTONSNECK_06` | Phillip Britton; 500 acres; 1735 |
| `PROP_CANADY_BRITTONSNECK_07` | Joseph Britton; 200 acres; 1770 |
| `PROP_CANADY_BRITTONSNECK_08` | John Britton; 510 acres; no year shown; separate inset |
| `PROP_CANADY_BRITTONSNECK_09` | Elias Horry Jr.; 524 acres; 1736 |
| `PROP_CANADY_BRITTONSNECK_10` | William Medcalf; no acreage shown; 1739 |
| `PROP_PORT_336_S213184_6_68` | Smith Fig. 4.4 caption: Thomas Port, 336 acres, Dunham's Bluff, SCDAH S213184:6,68 |

The first ten records describe labels on Phyllis Canady's secondary cadastral reconstruction, reproduced as Smith Fig. 4.3, p. 59. They do not certify independently inspected original grants or modern boundaries. The printed years stay in notes, not ownership intervals. Five reviewed outlines exist only in image pixels (1, 2, 5, 6, 7). Parcel 8 is an inset without an established main-map position; parcels 3 and 10 have incomplete depicted extents. The figure includes Joseph Britton's 1770 label and is not exclusively a 1730s map.

The Port record's 336-acre value is directly inspected caption evidence; the damaged handwritten reproduction has not independently yielded that measurement or a dependable complete boundary. Existing `ind_082` already cites exact source `SRC_S213184_6_68`. Its new connection therefore says **Named in reproduced plat caption**, with qualifications in `role`; it does not say Owner or invent tenure dates.

## Dunham Bluff reference dot

The Port 336-acre record now uses **33.8427,-79.3412**, rounded from official USGS GNIS feature **1222152**, **Dunham Bluff**, class **Cliff**. The full official point is latitude 33.84267273215095, longitude -79.34116482262675, in requested/returned EPSG:4326. The service returns Marion and Florence county associations for the same feature and point; they are not two bluffs. No historical county is assigned to the tract from these modern attributes.

Its display qualification is **Approximate named-place reference: Dunham Bluff (GNIS); not tract centroid or boundary**. Smith Fig. 4.4 explicitly names the bluff, so its modern named-place point supplies geographic context for that caption. The dot does **not** identify the center, boundaries, corners, owner's residence, camp, or ferry landing of the historical tract. The tract remains ungeoreferenced. The modern boat-ramp reference is neither substituted nor averaged with GNIS.

The new dedicated source is `SRC_USGS_GNIS_1222152`. Existing sources `SRC_CANADY_BRITTONSNECK`, `SRC_SMITH_2021`, and `SRC_S213184_6_68` are reused. The title/edition page was not supplied; the existing Smith bibliography is not rewritten or merged with `SRC_SMITH_2009`.

## Separate location corrections

`smith-location-corrections.json` contains two update operations with complete `expected` before-state rows. Import the new geographic sources first, then preview corrections against current live data and retain the server conflict check. Full prior notes are preserved before an explicit superseding coordinate review.

- `PROP_SNOWS_ISLAND`: replace the former point, about 60 km from the official named feature, with **33.8274,-79.3439** from USGS GNIS **1226731**. Display **Snow Island — general island reference**, modern county Florence, and a qualification that this is neither a camp location nor a parcel centroid. Source `SRC_USGS_GNIS_1226731` supports this reference.
- `PROP_PORTS_FERRY`: clear its latitude and longitude. The official Florence County plan, printed p. 81, places its commemorative marker near 33.859717,-79.446950 and says the ferry was three miles northeast on the Pee Dee. The old property point is about 57 km from the marker. Do not substitute the roadside marker or invent a three-mile bearing projection. Source `SRC_FLORENCE_PLAN_2032_MARKERS` documents that distinction.

Individual coordinates, existing acreage, historical date ranges, and ownership links are unchanged by these corrections. Obsolete Parker GPS/island-center or vague plat-derived coordinate descriptions are explicitly superseded, not repurposed as provenance for the new point.

## Held identifications

- No Canady label is merged into an existing person. The 1736 Francis Britton labels are not established as Revolutionary roster person `ind_151`; Elias Horry Jr. is not identified as `ind_sjs_elias_horry_commissioner`. Surname proximity does not establish kinship or allegiance.
- Port's 1755 grant, 1763 memorial, 1775 memorial, 336-acre caption-defined plat, and ferry stay distinct. The 36-acre prose versus 336-acre caption conflict is unresolved; arithmetic addition of 36 and 300 does not prove a title chain.
- Existing Michie 313- and 568-acre records are not duplicated. Fig. 3.2 depicts only the 313-acre detail. The full original composite and separate December 2/4, 1783 certificates support the existing records, without creating ownership start dates. William Goddard's generation and James Michie's estate identity remain unresolved; Hugh Giles's survey role does not imply ownership or residence.
- General family-map labels remain source annotations, not individual owners or parcel boundaries. Fig. 4.1's approximate georeferencing does not improve the historical precision of its household placements.
- Munnerlyn's 1865 plat is not merged with the 1817 Thomas Munnerlyn or converted into a pre-1790 holding. Uncertain neighbor names, the 1813 Snow's Island map, and prose-only acreage totals are not imported as new holdings here.
- Existing Goddard, Giles, Snow, Greaves, Witherspoon, and Munnerlyn notes are not overwritten. Claims requiring absent full prose-page images remain held.

## Validation and import handling

The fresh public snapshot at **2026-11-28T12:23Z** contains all 17 tables and 1,267 rows. All **15 additions are absent**. Both complete expected correction rows exactly match live data. All columns conform to the current tables, all references resolve, and no new keys repeat. All ownership dates remain blank. The qualified `IND_PROPERTY` link requires support for empty `date_from`; do not invent a date if an older importer rejects it.

Image assets are separate from the import: Fig. 4.3 maps to the ten numbered records; Fig. 4.4 to the Port 336-acre record; Fig. 3.2 only to existing `PROP_MICHIE_1783_313`. Full Michie archive photos can accompany both retained remainders with portion-specific captions. The new Dunham reference does not transform the pictured Port boundary into geographic geometry.

The executor reset before this final update. This data-only packet was recovered from the retained exact reviewed labels, source facts, and complete correction baselines; official GNIS queries and all live-data checks were repeated. No new inference was introduced to replace a lost original image or full prose page. Recovery validation and raw official responses accompany the working packet.
