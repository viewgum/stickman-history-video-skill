# Example: the Pig War of 1859

A 46-second stickman history script (122 words at 160 words a minute). Two sides, a running count and an island, so it needs a tool
that draws all three, or a hand-drawn edit. Every date, number and event is in the National Park Service's account; the figures and
the screen are ideas for the drawings, not facts from that page. It leaves out the officers' names, because a viewer can follow the
story without them, and it says what the admiral did instead of quoting him, which keeps the line short.

This script is from ViewGum's guide [How to make stickman history videos](https://viewgum.com/guides/how-to-make-stickman-history-videos).
The claims list below quotes the source page, read on December 5, 2026.

## The script, the scene plan and the claims

| The voice says | The figures do | On screen |
|---|---|---|
| In 1859, a pig nearly started a war. | A pig digs. A figure runs out and throws up both arms | 1859 |
| Britain and the United States both claimed San Juan Island. | Two figures in two colors each plant a flag | The island's outline |
| Their treaty put the border in a channel, but there were two. | Both point at different water | Two lines, one each side of the island |
| On June 15, an American shot a pig rooting in his garden. It belonged to the Hudson's Bay Company. | The figure stands over an empty garden as another arrives | June 15 |
| The British threatened to arrest him. The Americans asked for soldiers, and 64 landed. | One figure points, the other waves for help, then a row marches in | A counter to 64 |
| British warships came. By the end of August, 461 Americans were camped there. | Ships slide in. The row on shore grows | A counter to 461 |
| But the British admiral refused to go to war over a pig. | A figure in a tall hat folds its arms and shakes its head | Nothing: let the pose land |
| Officers from both sides even went to church together. | Both colors sit down on one bench | Nothing |
| Troops from both sides shared the island for 12 years, until a ruling gave it to the United States. | Two tents, one each side. One flag comes down | 1872 |
| The only casualty was the pig. | Both figures take off their hats | The garden from the first scene |

The same script as the checker reads it, with its claims list:

```text
In 1859, a pig nearly started a war. | A pig digs. A figure runs out and throws up both arms | 1859
Britain and the United States both claimed San Juan Island. | Two figures in two colors each plant a flag | The island's outline
Their treaty put the border in a channel, but there were two. | Both point at different water | Two lines, one each side of the island
On June 15, an American shot a pig rooting in his garden. It belonged to the Hudson's Bay Company. | The figure stands over an empty garden as another arrives | June 15
The British threatened to arrest him. The Americans asked for soldiers, and 64 landed. | One figure points, the other waves for help, then a row marches in | A counter to 64
British warships came. By the end of August, 461 Americans were camped there. | Ships slide in. The row on shore grows | A counter to 461
But the British admiral refused to go to war over a pig. | A figure in a tall hat folds its arms and shakes its head | Nothing: let the pose land
Officers from both sides even went to church together. | Both colors sit down on one bench | Nothing
Troops from both sides shared the island for 12 years, until a ruling gave it to the United States. | Two tents, one each side. One flag comes down | 1872
The only casualty was the pig. | Both figures take off their hats | The garden from the first scene

Sources:
National Park Service, "The Pig War", San Juan Island National Historical Park: https://www.nps.gov/sajh/learn/historyculture/the-pig-war.htm
- 1859, June 15, an American, the pig, the garden: "The crisis came on June 15, 1859, when Lyman Cutlar, an American, shot and killed a company pig rooting in his garden."
- Britain, the United States, San Juan Island: "The San Juan Islands lay between, and both sides claimed the entire island group." "In 1871, when Great Britain and the United States signed the Treaty of Washington, the San Juan question was referred to Kaiser Wilhelm I of Germany for settlement."
- The Hudson's Bay Company: "As early as 1845, the Hudson's Bay Company, based at Fort Victoria, claimed San Juan Island, only seven miles across the Haro Strait."
- The treaty and the two channels: "The "channel" described in the treaty was actually two channels: the Haro Strait, nearest Vancouver Island, and the Rosario Strait, nearer the mainland."
- The British threatened to arrest him; the Americans asked for soldiers: "When British authorities threatened to arrest Cutlar and evict all Americans from the island as trespassers, a delegation sought military protection from Brig. Gen. William S. Harney, the anti-British commander of the Department of Oregon."
- 64 landed: "Pickett's 64-man unit landed on July 27 and encamped near the HBC wharf on Griffin Bay, just north of Belle Vue Sheep Farm."
- British warships: "Hornby was soon joined by two more warships, HMS Satellite and HMS Plumper"
- August, 461 Americans: "By August 31, 461 Americans were encamped in the woods just north of Belle Vue Sheep Farm, protected by 14 field cannons."
- The admiral refused: "Baynes, appalled at the situation, advised Douglas that he would not "involve two great nations in a war over a squabble about a pig.""
- Church together: "It was all great fun for tourists arriving on excursion boats from Victoria, not to mention the officers from both sides who attended church service together aboard the Satellite and shared whisky and cigars in Charles Griffin's tidy home."
- 12 years, the ruling, 1872: "San Juan Island remained under joint military occupation for the next 12 years." "On October 21, 1872, the commission, through the kaiser, ruled in favor of the United States, establishing the boundary line through Haro Strait."
- The only casualty: "Peace had finally come to the 49th parallel, and San Juan Island would be long remembered for the "war" in which the only casualty was a pig."
```

## Checker

`node check.mjs --seconds 45 pig-war.txt`

```text
PASS  lines: 10 lines
PASS  length: 122 words, about 46 seconds at 160 words a minute
PASS  length vs target: aimed at 45 s, about 120 words; this is 2% over
PASS  first line: "In 1859, a pig nearly started a war."
PASS  one idea a line: every line 22 words or fewer
PASS  scene plan: every line has an action for the figures
PASS  dates on screen: every year said is on screen in its line
PASS  numbers sourced: all 5 numbers are in the sources list
PASS  names sourced: all 8 names are in the sources list
PASS  quotes: no quoted words
PASS  thoughts: no invented thoughts

0 FAIL, 0 WARN
```
