# How an episode is made

A vertical horror Short (1080x1920, 30 fps, 60 to 120 seconds) that retells one real legend in original words.

## Story
- Pick a legend that is not in `STORIES.md`, from a different culture than the last few. Check its details on the web first.
- Dread and one strong reveal. No gore, no children harmed, no suicide. Adults only as victims or ghosts.
- Open with a warning or a hook in the first three seconds. Short spoken sentences. End on a last scare.
- Retell in new words. Never copy a published version. Keep to old or traditional legends, not modern authors' characters.
- Say in the description what the legend is, where it comes from and what was changed.

## Making it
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
