# Tokyo Rail V15

[Play Tokyo Rail](https://banban1601.github.io/tokyo-rail/)

Follow trains on a map of Tokyo, explore stations on foot, ride as a passenger or drive a train. Station layouts and fares are simulated. For travel information, check with the railway operator.

## Getting started

Open the game in a current browser with WebGL 2 and hardware acceleration. The first visit downloads about 114 MB. Open **Stations** and select **Landmarks** for the Tōzai Line stations, bridges and Gyōtoku Depot. At Nishi-funabashi, press **E** to enter and **F** for the directory. Search for **Rapid** to try a passing run.

To explore Akihabara, select **Explore stations** and choose **JY03** on the Yamanote Line.

| Control | Action |
| --- | --- |
| W A S D | Walk |
| Drag | Look around |
| E | Tap an IC card or interact with a nearby object |
| F | Open the station directory |

After tapping the reader, walk through the open lane.

In **Driver**, press **F** for the desk. On the Tōzai Line, close the doors with **X** and hold **D** while driving. Use **1–4** for power, **N** to coast and **S** to brake. Releasing **D** while moving trips the emergency brake. Reset with **Z** at a standstill. On the Chiyoda Line, hold **1–4** for power and release to coast.

## Standalone HTML

Clone this repository or download and extract its ZIP. From the repository root, use Node.js 22 or later to run the following command.

```sh
node restore.mjs
```

This creates `Tokyo-Rail.html` without overwriting an existing file. Open it in a browser to play. The original HTML includes the source, data and credits. Live feeds require internet access.

## Web edition

The launcher reads the geography, elevation, building and texture layers and the game template from `assets/`. It verifies the SHA-256 values in `manifest.json` and reconstructs the original HTML in the browser. Both editions use the same game code and data.

V15 SHA-256 is `0258cc0fdadec1a3b6101c6abc6ec8ee023bb5115f4617f5ade063c56210a22a`.
