# Tokyo Rail V13

[Play Tokyo Rail](https://banban1601.github.io/tokyo-rail/)

Follow trains on a map of Tokyo, explore stations on foot, ride as a passenger or drive a train. Station layouts and fares are simulated. For travel information, check with the railway operator.

## Getting started

Open the game in a current browser with WebGL 2 and hardware acceleration. The first visit downloads about 46 MB. To explore Akihabara, select **Explore stations** and choose **JY03** on the Yamanote Line.

| Control | Action |
| --- | --- |
| W A S D | Walk |
| Drag | Look around |
| E | Tap an IC card or interact with a nearby object |
| F | Open the station directory |

After tapping the reader, walk through the open lane.

## Standalone HTML

Clone this repository or download and extract its ZIP. From the repository root, use Node.js 22 or later to run the following command.

```sh
node restore.mjs
```

This creates `Tokyo-Rail.html` without overwriting an existing file. Open it in a browser to play. The original HTML includes the source, data and credits. Live feeds require internet access.

## Web edition

The launcher reads the 13 data layers and the game template from `assets/`. It verifies the SHA-256 values in `manifest.json` and reconstructs the original HTML in the browser. Both editions use the same game code and data.

V13 SHA-256 is `8ea1c0bba355ac2dace407d6e0a791f7c12b4a800c87355a276c3b81ad980cf3`.
