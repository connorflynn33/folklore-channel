# How an episode is made

A vertical Short (1080x1920, 30 fps, 60 to 120 seconds) that retells one story in original words.

## Story
Since December 2026 the channel tells stories of Catholic saints, priests, popes and the Church (it used to be horror folklore, episodes 1 to 5), They do not have to be scary: the tone can be eerie, dramatic, inspiring or moving, whatever fits the story. The owner did not like the illuminated-manuscript look of episode 6 and liked the lit 3D cartoon of `cure-of-ars`.
- Pick a story that is not in `STORIES.md`: a striking episode from a saint's, priest's or pope's life or legend (miracles, conversions, acts of courage, apparitions, spiritual battles, martyrdoms told without gore). Vary the tone too. Vary countries and centuries. Check its details on the web first.
- Tell it faithfully and reverently: never mock the faith or the saint. Say plainly when something is legend or testimony rather than established history.
- Hook in the first three seconds, a clear turning point, a memorable last line. Short spoken sentences. No gore, no harm to children shown, no suicide.
- Retell in new words. Never copy a published version or translation.
- Say in the description who the person is, where and when it happened, the sources and what was changed.

## Animation style
The channel owner wants the animation style to vary between videos. Check the Style column in `STORIES.md` and do not use the same style as the previous episode. Pick what suits the legend.
- **2D drawn**: `teke-teke`, `noppera-bo`, `nuckelavee` (`node ep.js`, canvas).
- **Illuminated manuscript**: `tarasque` (`node ep.js`, canvas, kit in `illum.js`). The picture is a miniature on a parchment page with gold leaf, diaper backgrounds, ivy borders and the narration written below in blackletter with key words in red.
- **Lit 3D cartoon**: `deacon`, `cure-of-ars` (three.js in `kit3d.js`, filmed by `film.py`). Big-eyed cartoon people, a realistic monster, warm lantern light against cold moonlight, bold white captions with key words in red. The owner asked for this look, so come back to it often.
- New styles are welcome, such as paper cutout, shadow puppets, woodcut or ink wash, if test frames look good enough to publish.

### Rendering the 3D style
Run from the episode folder, with `vo.json` already made by `voice.py`:
1. `python3 film.py info` writes `cues.json`. `python3 film.py stills out.jpg 4.4 9.7 ...` draws test frames at those seconds.
2. `python3 film.py render out 0 1 2 ...` draws scenes, about 1.2 seconds a frame. Split the scenes between two processes: a 105 second video takes about 35 minutes. Finished scenes are skipped on a rerun.
3. A scene must not rely on objects that another scene creates, because scenes render in separate processes.
4. Join, then encode at `-crf 25 -maxrate 6000k -bufsize 12000k`.

## Making it (2D style; story, sound, joining and checks apply to all)
Start from the closest folder in `episodes/`, but draw new scenes, figures, colours and sound each time. Episodes must not look like copies of each other.
1. `sh setup.sh`
2. `voice.py bm_lewis .92` records the narration and writes timings.
3. `node ep.js stills 1 5 9 ...` draws test frames to `sheet.jpg`. Look at them and fix problems before rendering.
4. `node ep.js render 0 1 2 ...` draws each scene. `audio.py` builds music and effects (`mix.wav`).
5. Join the scenes with ffmpeg (concat, `-c copy`), bring sound to about -14.5 LUFS with a limiter, and encode at `-crf 29 -preset medium`. Keep the file under 90 MB.
6. Check the finished file: length, loudness, and frames from start, middle and end.

## Publishing
- Videos live on the `media` branch, not on `main`. Keep only the last five.
- Link: `https://raw.githubusercontent.com/connorflynn33/folklore-channel/media/<file>.mp4`
- Post through Metricool: YouTube, type short, public, not made for kids, 4 PM America/New_York.
- Check Metricool for an existing post that day first. Never schedule two for one day.
- Add the episode to `STORIES.md`.
