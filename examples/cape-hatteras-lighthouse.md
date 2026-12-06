# Example: moving the Cape Hatteras Lighthouse, 1999

A 44-second stickman history script (117 words at 160 words a minute), written for this repository from one source: the National
Park Service's page on the move, read on December 5, 2026. One side, one place and something physical in every line (lift, push,
roll, set down), which is what stick figures act out best. The figures and the screen are ideas for the drawings, not facts from
that page. The last line's comparison is arithmetic on two of the page's numbers: 1,600 feet now against 1,500 in 1870.

## The script and the scene plan

| The voice says | The figures do | On screen |
|---|---|---|
| In 1999, workers moved the Cape Hatteras Lighthouse 2,900 feet. | A small figure leans both hands on a tall tower | 1999 |
| When it was finished in 1870, it stood 1,500 feet from the ocean. | The figure paces from the tower to the waves | 1870, then a ruler marked 1,500 feet |
| Storm tides kept washing sand off the island, and the ocean crept closer. | Waves wash over the figure's feet, and it steps back | Nothing: let the waves move |
| By 1970, the water was just 120 feet away. | The figure stands at the tower's base, water at its heels | 1970, and the ruler shrinks to 120 feet |
| So workers lifted all 4,830 tons of it off its foundation with hydraulic jacks. | A row of figures pumps jack handles, and the tower rises | A counter to 4,830 tons |
| Starting June 17, push jacks pulled it along steel tracks, 5 feet at a time. | Two figures push, and the tower slides one step, then another | June 17, then a counter in feet |
| It carried 60 sensors that measured tilt and vibration. | A figure with a clipboard squints up at the tower | 60 |
| On July 9, they set it down on its new foundation. | The row lowers the tower onto a square slab | July 9 |
| On November 13, it went back to work. | The figure flips a switch, and a beam sweeps the sky | November 13 |
| It ended up 1,600 feet from the ocean, farther than the day it was finished. | The figure paces back to the waves, a long way now | 1,600 feet beside the old 1,500 |

The same script as the checker reads it, with its claims list:

```text
In 1999, workers moved the Cape Hatteras Lighthouse 2,900 feet. | A small figure leans both hands on a tall tower | 1999
When it was finished in 1870, it stood 1,500 feet from the ocean. | The figure paces from the tower to the waves | 1870, then a ruler marked 1,500 feet
Storm tides kept washing sand off the island, and the ocean crept closer. | Waves wash over the figure's feet, and it steps back | Nothing: let the waves move
By 1970, the water was just 120 feet away. | The figure stands at the tower's base, water at its heels | 1970, and the ruler shrinks to 120 feet
So workers lifted all 4,830 tons of it off its foundation with hydraulic jacks. | A row of figures pumps jack handles, and the tower rises | A counter to 4,830 tons
Starting June 17, push jacks pulled it along steel tracks, 5 feet at a time. | Two figures push, and the tower slides one step, then another | June 17, then a counter in feet
It carried 60 sensors that measured tilt and vibration. | A figure with a clipboard squints up at the tower | 60
On July 9, they set it down on its new foundation. | The row lowers the tower onto a square slab | July 9
On November 13, it went back to work. | The figure flips a switch, and a beam sweeps the sky | November 13
It ended up 1,600 feet from the ocean, farther than the day it was finished. | The figure paces back to the waves, a long way now | 1,600 feet beside the old 1,500

Sources:
National Park Service, "Moving the Lighthouse", Cape Hatteras National Seashore: https://www.nps.gov/caha/learn/historyculture/movingthelighthouse.htm
- 1999, 2,900 feet: "In 1999, the Cape Hatteras Light Station, which consists of seven historic structures, was successfully relocated 2,900 feet from the spot on which it had stood since 1870."
- The Cape Hatteras Lighthouse: "Prior to its move in 1999, the Atlantic Ocean had encroached on the base of the Cape Hatteras Lighthouse."
- 1870, 1,500 feet: "When completed in 1870, the Cape Hatteras lighthouse was located a safe 1,500 feet from the ocean."
- Storm tides and sand: "Even then, however, storm-driven tides completely washed over Hatteras Island, eroding sand from the ocean side of the island and depositing it on the sound side."
- 1970, 120 feet: "By 1970, this process, which has caused the gradual westward migration of the Outer Banks for at least the past 10,000 years, left the lighthouse just 120 feet from the ocean's edge and almost certain destruction."
- 4,830 tons, lifted off its foundation: "In simple terms, the concept of moving the 4,830 ton structure consisted of lifting it off its foundation, transferring the load to a transport system, moving the tower along a prepared move route, and installing it on the new foundation."
- Hydraulic jacks: "Hydraulic jacks built into the main beams were used to effect the 6 foot raise so that roll beams and rollers could be introduced."
- June 17, steel tracks: "After it was lifted, the tower moved along to its new location 2,900 feet to the southwest on steel mats starting on June 17, 1999. Steel track beams became rails and roller dollies permitted the support frame to move along the track."
- Push jacks, 5 feet at a time: "Push jacks, clamped to the track pulled the frame forward 5 feet at a time."
- 60 sensors (the page writes "sixty"): "The lighthouse was equipped with sixty automated sensors to measure the transfer of the load, tilt, vibration, and shaft diameter."
- July 9: "On July 9, 1999 the lighthouse was carefully placed onto its new foundation, which foundation consists of a 60' x 60' steel-reinforced concrete slab 4 feet deep, 5 feet of brick, and 1 1/2 to 2 feet of rock."
- November 13: "The Cape Hatteras Lighthouse, sentinel of the perilous Diamond Shoals, where the Gulf Stream meets the Labrador Current, witness to the tragic sinking and triumphant rescues claimed by the "Graveyard of the Atlantic," resumed its duties on November 13, 1999 and continues to do so to this day."
- 1,600 feet: "Now safely 1,600 feet from the ocean, it should not be threatened by the indomitable ocean waves for another 100 years."
```

## Checker

`node check.mjs --seconds 45 lighthouse.txt`

```text
PASS  lines: 10 lines
PASS  length: 117 words, about 44 seconds at 160 words a minute
PASS  length vs target: aimed at 45 s, about 120 words; this is 3% under
PASS  first line: "In 1999, workers moved the Cape Hatteras Lighthouse 2,900 fe..."
PASS  one idea a line: every line 22 words or fewer
PASS  scene plan: every line has an action for the figures
PASS  dates on screen: every year said is on screen in its line
PASS  numbers sourced: all 13 numbers are in the sources list
PASS  names sourced: all 4 names are in the sources list
PASS  quotes: no quoted words
PASS  thoughts: no invented thoughts

0 FAIL, 0 WARN
```
