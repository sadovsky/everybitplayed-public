# 66 NES jumps, as dots

66 players from NES games jump at the same moment, each one a dot at its true height and speed. It is the plain version of [How high can your NES player jump?](https://everybitplayed.com/nes/players-jump/), which shows the games' own characters. There is no game art here, only measurements.

**To see it:** download the repository and open `players-jump/index.html`. It needs no server and no internet.

- Point at a dot, or tap it, for the game's name and numbers.
- **Tap instead of hold** shows what a short press does. In some games it makes no difference.
- **Draw the arcs** moves the dots to the right as time passes, so each jump draws its curve.

## Files

| File | What it is |
|---|---|
| `jumps.json` | the measurements |
| `page.html` | the page and the animation, without the data |
| `build.mjs` | puts the two together: `node build.mjs` (Node 18 or later, nothing to install) |
| `index.html` | the result |

## The data

`jumps.json` is a list, lowest jump first:

```json
{ "game": "Spelunker", "slug": "spelunker", "held": [0, 2, 4, 5, 7], "tapped": [0, 2, 4, 5, 7] }
```

`held` is a jump with the button kept down, `tapped` one with the shortest press that the game answers. (The example is cut short.) Each number is the height above the ground on one frame, in pixels of the NES picture. The console shows 60.0988 frames a second, and the brick used as a measure on the page is 16 pixels high.

## How it was measured

We ran each game in an emulator, pressed the button from a script and read the player's height from the game's memory on every frame.

- One standing jump from one place in each game, with the default character and no power-ups. *Super Mario Bros. 2* is here with all four of its characters, and *Metroid* and *Zelda II* twice: for the second jump we switched on the High Jump Boots and the Jump spell in the games' memory.
- Each list starts when the player first moves, so the delay between the button and the jump is not in it.
- The shortest press is one frame. *Ghosts'n Goblins* and *Solomon's Key* ignore that, so theirs is three.
- In a few games the jump button is Up. In *The Legend of Kage* he jumps in the open, away from the trees, because beside one he climbs it instead.
- These are the games we could measure, not a ranking of every NES game.
