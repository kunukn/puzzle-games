# Sound credits

Every sound is released under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), as stated on its own page
(checked 2026-12-28, the donkey and the raccoon 2026-12-31, the kangaroo and the budgie 2027-01-01). Only add CC0: this repo is public, and the licenses of Pixabay and
Mixkit limit passing the files on.

## Kenney (www.kenney.nl)

| File                                  | Source pack                                                 | Original file                           |
| ------------------------------------- | ----------------------------------------------------------- | --------------------------------------- |
| `tap-1.wav`–`tap-5.wav`               | [Impact Sounds](https://kenney.nl/assets/impact-sounds) 1.0 | `impactGeneric_light_000`–`_004`        |
| `thud-1.wav`–`thud-3.wav`             | Impact Sounds                                               | `impactSoft_medium_000`, `_002`, `_003` |
| `clack-1.wav`–`clack-3.wav`           | Impact Sounds                                               | `impactWood_light_000`, `_002`, `_003`  |
| `stomp-1.wav`–`stomp-3.wav`           | Impact Sounds                                               | `impactWood_medium_002`–`_004`          |
| `step-grass-1.mp3`–`step-grass-5.mp3` | Impact Sounds                                               | `footstep_grass_000`–`_004`             |
| `step-snow-1.mp3`–`step-snow-5.mp3`   | Impact Sounds                                               | `footstep_snow_000`–`_004`              |
| `win.mp3`                             | [Music Jingles](https://kenney.nl/assets/music-jingles)     | `jingles_PIZZI10` (rising D–E–F♯–G)     |
| `lose.mp3`                            | Music Jingles                                               | `jingles_PIZZI11` (falling G–F♯–E–D)    |

Short hits are trimmed WAV (no codec padding, so they land with the
animation); jingles are MP3, where a few ms of lead-in doesn't matter.

```sh
# Hits: trim leading silence, −3 dB, short fade-out, mono 32 kHz WAV
ffmpeg -i impactGeneric_light_000.ogg \
  -af "silenceremove=start_periods=1:start_threshold=-50dB,volume=-3dB,afade=t=out:st=0.1:d=0.04" \
  -ac 1 -ar 32000 -c:a pcm_s16le -t 0.14 tap-1.wav

# Jingles: −3 dB, mono 64 kbps MP3
ffmpeg -i jingles_PIZZI10.ogg -af volume=-3dB -ac 1 -ar 44100 \
  -c:a libmp3lame -b:a 64k win.mp3
```

The stomps are cut like the hits, at 0.16 s and with their loudest 50 ms at −15 dB. The steps
are MP3 like the animals, 0.2 s at −16 dB.

The "no" (`nope-1.wav`–`nope-3.wav`) is two low knocks in one clip, from
`impactSoft_medium_000`–`_003`: one at 65% speed, then the next at 60%, 120 ms later.

## Water

Paddle strokes by EpicWizard, all from the pack
[Water - Paddle Strokes](https://freesound.org/people/EpicWizard/packs/17730/) on Freesound (each
page checked 2026-12-31), cut from the public previews. Each is 0.85 s, so that it is over before
the boat lands (`SAIL_MS`).

| File          | Source                                                           | From  |
| ------------- | ---------------------------------------------------------------- | ----- |
| `water-1.mp3` | [316581](https://freesound.org/people/EpicWizard/sounds/316581/) | 0.1 s |
| `water-2.mp3` | [316592](https://freesound.org/people/EpicWizard/sounds/316592/) | 0.1 s |
| `water-3.mp3` | [316587](https://freesound.org/people/EpicWizard/sounds/316587/) | 0 s   |
| `water-4.mp3` | [316593](https://freesound.org/people/EpicWizard/sounds/316593/) | 0.1 s |
| `water-5.mp3` | [316582](https://freesound.org/people/EpicWizard/sounds/316582/) | 0.2 s |
| `water-6.mp3` | [316579](https://freesound.org/people/EpicWizard/sounds/316579/) | 0.1 s |

As loud as the animals, but with slow fades and without the hiss at the top, as it is heard on
every trip:

```sh
ffmpeg -ss $FROM -t 0.85 -i 316581.mp3 \
  -af "highpass=f=150,lowpass=f=3500,afade=t=in:d=0.12,afade=t=out:st=0.45:d=0.4,volume=${GAIN}dB,alimiter=limit=0.8:level=false" \
  -ac 1 -ar 44100 -c:a libmp3lame -b:a 64k water-1.mp3
```

## Animals and munching

Single calls cut from longer recordings, on Freesound unless another place is named. They
were cut from Freesound's public previews (MP3), not from the originals. There was no
recording of a skunk: 387068 is "some small beasty". Nor of a kangaroo: 399620 is a person who
clicks their tongue, like the cluck of a mother. Each take is two or three clicks of 0.09 s, 0.03 s apart.

| File                   | Source                                                                                  | From                   | Length |
| ---------------------- | --------------------------------------------------------------------------------------- | ---------------------- | ------ |
| `voice-dog-1.mp3`      | [236967](https://freesound.org/people/sadc0415/sounds/236967/) by sadc0415              | 0.07 s                 | 0.29 s |
| `voice-dog-2.mp3`      | [236967](https://freesound.org/people/sadc0415/sounds/236967/) by sadc0415              | 0.59 s                 | 0.28 s |
| `voice-dog-3.mp3`      | [344115](https://freesound.org/people/Bobbsy/sounds/344115/) by Bobbsy                  | 0.15 s                 | 0.2 s  |
| `voice-dog-4.mp3`      | `Bark.ogg` in [Baby Animals](https://opengameart.org/content/baby-animals-sounds-pack)  | 0 s                    | 0.17 s |
| `voice-cat-1.mp3`      | [436541](https://freesound.org/people/Mafon2/sounds/436541/) by Mafon2                  | 0.05 s                 | 0.41 s |
| `voice-cat-2.mp3`      | [262312](https://freesound.org/people/steffcaffrey/sounds/262312/) by steffcaffrey      | 0.01 s                 | 0.53 s |
| `voice-cat-3.mp3`      | [714179](https://freesound.org/people/bagenzo/sounds/714179/) by bagenzo                | 0 s                    | 0.7 s  |
| `voice-sheep-1.mp3`    | [362283](https://freesound.org/people/zachrau/sounds/362283/) by zachrau                | 0.24 s                 | 0.72 s |
| `voice-sheep-2.mp3`    | [362283](https://freesound.org/people/zachrau/sounds/362283/) by zachrau                | 11.78 s                | 0.96 s |
| `voice-sheep-3.mp3`    | [210511](https://freesound.org/people/Yuval/sounds/210511/) by Yuval                    | 1.35 s                 | 1.0 s  |
| `voice-sheep-4.mp3`    | [210511](https://freesound.org/people/Yuval/sounds/210511/) by Yuval                    | 21.59 s                | 1.0 s  |
| `voice-goat-1.mp3`     | [842964](https://freesound.org/people/papimre/sounds/842964/) by papimre                | 9.58 s                 | 0.78 s |
| `voice-goat-2.mp3`     | [842964](https://freesound.org/people/papimre/sounds/842964/) by papimre                | 16.95 s                | 0.84 s |
| `voice-goat-3.mp3`     | [842964](https://freesound.org/people/papimre/sounds/842964/) by papimre                | 42.97 s                | 1.0 s  |
| `voice-cow-1.mp3`      | [177253](https://freesound.org/people/JosephSardin/sounds/177253/) by JosephSardin      | 1.13 s                 | 1.19 s |
| `voice-cow-2.mp3`      | [177253](https://freesound.org/people/JosephSardin/sounds/177253/) by JosephSardin      | 3.73 s                 | 1.3 s  |
| `voice-cow-3.mp3`      | [177253](https://freesound.org/people/JosephSardin/sounds/177253/) by JosephSardin      | 6.29 s                 | 1.3 s  |
| `voice-hen-1.mp3`      | [456803](https://freesound.org/people/Breviceps/sounds/456803/) by Breviceps            | 1.18 s                 | 0.57 s |
| `voice-hen-2.mp3`      | [456803](https://freesound.org/people/Breviceps/sounds/456803/) by Breviceps            | 4.66 s                 | 0.55 s |
| `voice-hen-3.mp3`      | [456803](https://freesound.org/people/Breviceps/sounds/456803/) by Breviceps            | 7.24 s                 | 0.6 s  |
| `voice-hen-4.mp3`      | [456803](https://freesound.org/people/Breviceps/sounds/456803/) by Breviceps            | 14.13 s                | 0.75 s |
| `voice-rooster-1.mp3`  | [435506](https://freesound.org/people/BenjaminNelan/sounds/435506/) by BenjaminNelan    | 0.17 s                 | 1.61 s |
| `voice-rooster-2.mp3`  | [383930](https://freesound.org/people/Navadaux/sounds/383930/) by Navadaux              | 0 s                    | 1.9 s  |
| `voice-rooster-3.mp3`  | [233167](https://freesound.org/people/JarredGibb/sounds/233167/) by JarredGibb          | 0.55 s                 | 1.64 s |
| `voice-goose-1.mp3`    | [554039](https://freesound.org/people/Navadaux/sounds/554039/) by Navadaux              | 0.4 s                  | 0.82 s |
| `voice-goose-2.mp3`    | [554039](https://freesound.org/people/Navadaux/sounds/554039/) by Navadaux              | 4.06 s                 | 0.95 s |
| `voice-goose-3.mp3`    | [554039](https://freesound.org/people/Navadaux/sounds/554039/) by Navadaux              | 5.79 s                 | 0.93 s |
| `voice-goose-4.mp3`    | [554039](https://freesound.org/people/Navadaux/sounds/554039/) by Navadaux              | 8.46 s                 | 0.78 s |
| `voice-mouse-1.mp3`    | [463789](https://freesound.org/people/shyguy014/sounds/463789/) by shyguy014            | 9.34 s                 | 0.57 s |
| `voice-mouse-2.mp3`    | [463789](https://freesound.org/people/shyguy014/sounds/463789/) by shyguy014            | 17.72 s                | 0.31 s |
| `voice-mouse-3.mp3`    | [463789](https://freesound.org/people/shyguy014/sounds/463789/) by shyguy014            | 21.27 s                | 0.35 s |
| `voice-owl-1.mp3`      | [465697](https://freesound.org/people/Breviceps/sounds/465697/) by Breviceps            | 0.21 s                 | 1.13 s |
| `voice-owl-2.mp3`      | [465697](https://freesound.org/people/Breviceps/sounds/465697/) by Breviceps            | 2.76 s                 | 1.2 s  |
| `voice-owl-3.mp3`      | [558397](https://freesound.org/people/Gerent/sounds/558397/) by Gerent                  | 1.34 s                 | 0.57 s |
| `voice-owl-4.mp3`      | [558397](https://freesound.org/people/Gerent/sounds/558397/) by Gerent                  | 2.1 s                  | 0.98 s |
| `voice-fox-1.mp3`      | [431302](https://freesound.org/people/Simon%20Spiers/sounds/431302/) by Simon Spiers    | 2.18 s                 | 0.61 s |
| `voice-fox-2.mp3`      | [431302](https://freesound.org/people/Simon%20Spiers/sounds/431302/) by Simon Spiers    | 5.09 s                 | 0.6 s  |
| `voice-fox-3.mp3`      | [431302](https://freesound.org/people/Simon%20Spiers/sounds/431302/) by Simon Spiers    | 9.86 s                 | 0.53 s |
| `voice-elephant-1.mp3` | [437949](https://freesound.org/people/craigsmith/sounds/437949/) by craigsmith          | 3.64 s                 | 1.2 s  |
| `voice-elephant-2.mp3` | [437949](https://freesound.org/people/craigsmith/sounds/437949/) by craigsmith          | 7.44 s                 | 1.2 s  |
| `voice-elephant-3.mp3` | [527845](https://freesound.org/people/D.jones/sounds/527845/) by D.jones                | 0.07 s                 | 1.06 s |
| `voice-wolf-1.mp3`     | [158780](https://freesound.org/people/Paresh/sounds/158780/) by Paresh                  | 2.78 s                 | 1.2 s  |
| `voice-wolf-2.mp3`     | [158780](https://freesound.org/people/Paresh/sounds/158780/) by Paresh                  | 7.74 s                 | 1.2 s  |
| `voice-wolf-3.mp3`     | [158780](https://freesound.org/people/Paresh/sounds/158780/) by Paresh                  | 15.38 s                | 1.2 s  |
| `voice-lion-1.mp3`     | [869002](https://freesound.org/people/Filmscore/sounds/869002/) by Filmscore            | 7.74 s                 | 0.68 s |
| `voice-lion-2.mp3`     | [869002](https://freesound.org/people/Filmscore/sounds/869002/) by Filmscore            | 8.96 s                 | 0.54 s |
| `voice-lion-3.mp3`     | [869002](https://freesound.org/people/Filmscore/sounds/869002/) by Filmscore            | 11.56 s                | 0.45 s |
| `voice-sparrow-1.mp3`  | [670176](https://freesound.org/people/freemaster2/sounds/670176/) by freemaster2        | 0.35 s                 | 0.24 s |
| `voice-sparrow-2.mp3`  | [670176](https://freesound.org/people/freemaster2/sounds/670176/) by freemaster2        | 6.99 s                 | 0.25 s |
| `voice-sparrow-3.mp3`  | [670176](https://freesound.org/people/freemaster2/sounds/670176/) by freemaster2        | 11.24 s                | 0.22 s |
| `voice-sparrow-4.mp3`  | [670176](https://freesound.org/people/freemaster2/sounds/670176/) by freemaster2        | 11.83 s                | 0.28 s |
| `voice-budgie-1.mp3`   | [240100](https://freesound.org/people/squashy555/sounds/240100/) by squashy555          | 19.58 s                | 0.66 s |
| `voice-budgie-2.mp3`   | [240100](https://freesound.org/people/squashy555/sounds/240100/) by squashy555          | 13.26 s                | 0.34 s |
| `voice-budgie-3.mp3`   | [240100](https://freesound.org/people/squashy555/sounds/240100/) by squashy555          | 23.08 s                | 0.65 s |
| `voice-budgie-4.mp3`   | [240100](https://freesound.org/people/squashy555/sounds/240100/) by squashy555          | 11.03 s                | 0.45 s |
| `voice-donkey-1.mp3`   | [388181](https://freesound.org/people/videokunst13/sounds/388181/) by videokunst13      | 1.62 s                 | 0.54 s |
| `voice-donkey-2.mp3`   | [388181](https://freesound.org/people/videokunst13/sounds/388181/) by videokunst13      | 2.24 s                 | 0.57 s |
| `voice-donkey-3.mp3`   | [388181](https://freesound.org/people/videokunst13/sounds/388181/) by videokunst13      | 3.27 s                 | 0.6 s  |
| `voice-donkey-4.mp3`   | [388181](https://freesound.org/people/videokunst13/sounds/388181/) by videokunst13      | 4.01 s                 | 0.65 s |
| `voice-raccoon-1.mp3`  | [717839](https://freesound.org/people/TRP/sounds/717839/) by TRP                        | 7.95 s                 | 0.3 s  |
| `voice-raccoon-2.mp3`  | [717839](https://freesound.org/people/TRP/sounds/717839/) by TRP                        | 15.66 s                | 0.66 s |
| `voice-raccoon-3.mp3`  | [717839](https://freesound.org/people/TRP/sounds/717839/) by TRP                        | 16.72 s                | 0.54 s |
| `voice-raccoon-4.mp3`  | [717839](https://freesound.org/people/TRP/sounds/717839/) by TRP                        | 18.9 s                 | 0.3 s  |
| `voice-kangaroo-1.mp3` | [399620](https://freesound.org/people/SoundsForHim/sounds/399620/) by SoundsForHim      | 0.7 s, 1.54 s, 2.31 s  | 0.33 s |
| `voice-kangaroo-2.mp3` | [399620](https://freesound.org/people/SoundsForHim/sounds/399620/) by SoundsForHim      | 5.31 s, 7.8 s          | 0.21 s |
| `voice-kangaroo-3.mp3` | [399620](https://freesound.org/people/SoundsForHim/sounds/399620/) by SoundsForHim      | 8.64 s, 6.85 s, 9.45 s | 0.33 s |
| `voice-chick-1.mp3`    | `Peeps.ogg` in [Baby Animals](https://opengameart.org/content/baby-animals-sounds-pack) | 0.05 s                 | 0.59 s |
| `voice-chick-2.mp3`    | `Peeps.ogg` in [Baby Animals](https://opengameart.org/content/baby-animals-sounds-pack) | 0.05 s                 | 0.37 s |
| `voice-chick-3.mp3`    | `Peeps.ogg` in [Baby Animals](https://opengameart.org/content/baby-animals-sounds-pack) | 0.27 s                 | 0.37 s |
| `voice-skunk-1.mp3`    | [387068](https://freesound.org/people/taure/sounds/387068/) by taure                    | 4.7 s                  | 0.2 s  |
| `voice-skunk-2.mp3`    | [387068](https://freesound.org/people/taure/sounds/387068/) by taure                    | 6.02 s                 | 0.26 s |
| `voice-skunk-3.mp3`    | [387068](https://freesound.org/people/taure/sounds/387068/) by taure                    | 11.32 s                | 0.17 s |
| `voice-skunk-4.mp3`    | [387068](https://freesound.org/people/taure/sounds/387068/) by taure                    | 12.19 s                | 0.2 s  |
| `roar-1.mp3`           | [437980](https://freesound.org/people/craigsmith/sounds/437980/) by craigsmith          | 73.02 s                | 0.97 s |
| `roar-2.mp3`           | [869002](https://freesound.org/people/Filmscore/sounds/869002/) by Filmscore            | 3.82 s                 | 1.4 s  |
| `roar-3.mp3`           | [437980](https://freesound.org/people/craigsmith/sounds/437980/) by craigsmith          | 90.41 s                | 1.21 s |
| `roar-4.mp3`           | [869002](https://freesound.org/people/Filmscore/sounds/869002/) by Filmscore            | 0.86 s                 | 0.92 s |
| `roar-5.mp3`           | [437980](https://freesound.org/people/craigsmith/sounds/437980/) by craigsmith          | 70.75 s                | 0.8 s  |
| `munch-1.mp3`          | [405629](https://freesound.org/people/pallen33/sounds/405629/) by pallen33              | 0.28 s                 | 0.71 s |
| `munch-2.mp3`          | [405629](https://freesound.org/people/pallen33/sounds/405629/) by pallen33              | 2.56 s                 | 0.46 s |
| `munch-3.mp3`          | [405629](https://freesound.org/people/pallen33/sounds/405629/) by pallen33              | 4.25 s                 | 0.41 s |
| `munch-4.mp3`          | [169188](https://freesound.org/people/Gorky173/sounds/169188/) by Gorky173              | 0.61 s                 | 0.19 s |

The same loudness for all, by the loudest 50 ms (`$GAIN` brings it to −15 dB), then mono
64 kbps MP3:

```sh
ffmpeg -ss $FROM -t $LENGTH -i 344115.mp3 \
  -af "highpass=f=100,volume=${GAIN}dB,alimiter=limit=0.8:level=false,afade=t=in:d=0.008,afade=t=out:st=$FADE_START:d=$FADE" \
  -ac 1 -ar 44100 -c:a libmp3lame -b:a 64k voice-dog-1.mp3
```
