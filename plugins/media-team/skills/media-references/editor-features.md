# Editor features

The editing features worth having for a talking-head, screen-recording or motion workflow, each with the tool that showed it and how our editor does it today with ffmpeg-skill's scripts, HyperFrames and whisperX. **Ideas only: no text or code is copied from any of these tools.** hyperedit has no licence and pireel is AGPL-3.0, so nothing from either may be copied into this repo or an app, only described. This file is also the feature brief for a future OS Flow editor app.

Tools read (local clones, 2026-12-11): kevinbadi/hyperedit `35b2736`, pireel/pireel `51fb487`, openfilm/openfilm `0055095`, browser-use/video-use `43cfc56`, riecodes/free247editor `55f0c92`, alchaincyf/huashu-motion `eae3d7f`.

Paths: `ffmpeg/scripts/` is ffmpeg-skill (run with `python3`), `hf` means `npx --yes hyperframes@0.10.35` with the variables in `SKILL.md` set.

## Cutting

### 1. One-step pause and filler removal

**What it does:** removes dead air, breaths, "um", "uh" and stalls in one pass, so a raw recording becomes a tight first cut without hand-trimming.

- **Seen in:** hyperedit (a one-click "remove dead air" that finds silences by level and length, cuts every quiet span, and keeps a separately extracted audio track cut the same way so picture and sound stay in sync); video-use (fillers judged from a word-level verbatim transcript rather than a cleaned one); pireel (pauses inside a sentence count too, and pauses are shortened, not removed, so speech keeps its breath).
- **How we do it:** transcribe once with whisperX (word timings), then `silence.py talk.mp4 --speech-aware --filler --words talk.json`. Shorten long pauses to about 0.15 to 0.25 s rather than closing them to zero. One step, then the self-check (feature 6).

### 2. Edit by transcript

**What it does:** the transcript is the edit surface: delete a sentence from the text and the cut follows; click a word to jump there.

- **Seen in:** pireel (its core editing mode); video-use (a phrase-level transcript with time ranges is the main thing the agent reads, which gives word-accurate cuts from text alone at a fraction of the tokens).
- **How we do it:** pack the whisperX JSON into `edit/transcript.md`, one line per phrase, broken at pauses of 0.5 s or more, each line prefixed `[start-end]`. Cut decisions go in `edit/cuts.md` (kept and removed lines, with the reason). Cut with `cut.py talk.mp4 --words talk.json --word-segments FIRST-LAST` or `--segments`. The owner can mark up `cuts.md` directly.

### 3. Retakes and false starts

**What it does:** where a line was said twice, keeps the best complete take and drops the rest.

- **Seen in:** video-use (a sub-agent picks the best take of each beat across clips and assembles by beat, not by file order); free247editor (removes false starts and retakes as part of its first cut).
- **How we do it:** scan `transcript.md` for repeated phrases; keep the last complete, fluent take unless the script beat says otherwise, and list each choice in the cut report with both timestamps.

### 4. Cuts that never clip a word

**What it does:** every cut lands between words, with a little padding, so no syllable is chopped.

- **Seen in:** video-use (snap each edge to a word boundary, pad 30 to 200 ms because timestamps drift, prefer silences of 400 ms or more, treat gaps under 150 ms as unsafe).
- **How we do it:** cut points come from whisperX word ends and starts, padded about 50 ms before the first kept word and 80 ms after the last; `cut.py --words` snaps for us.

### 5. Short fades at every cut, and J and L cuts

**What it does:** a tiny audio fade at each join removes clicks; a J or L cut lets the next voice start early or the last one run on, so cuts feel natural.

- **Seen in:** video-use (a 30 ms audio fade in and out on every segment); HyperFrames (J and L cuts as a separate audio element).
- **How we do it:** 30 ms audio fades at each join: `cut.py --segments ... --declick-ms 30` (its default is 20 ms; a stream-copy join is not faded, so re-encode), or `afade` in each segment extract; J and L cuts with `join.py a.mp4 b.mp4 --transition none --audio-lead 0.5` (`--audio-lag`), or a separate `<audio>` in a HyperFrames assembly. A picture crossfade of 4 to 8 frames only where a jump cut would jar.

### 6. A self-check of every cut

**What it does:** before anyone sees a draft, the editor looks at and measures each cut in the rendered output.

- **Seen in:** video-use (a filmstrip plus waveform around every cut, about 1.5 s each side, checking for a flash, an audio spike, a caption hidden behind an overlay; capped at three fix passes, then flag what is left); huashu-motion (checks for single-frame pops and dead time before delivery).
- **How we do it:** for each cut, `hf snapshot --at <t-0.2>,<t+0.2>` on a HyperFrames assembly or `look.py out.mp4 --tiles` or `cut.py --audition DIR` (a short clip of each join) on an ffmpeg one; loudness with `ffmpeg -i out.mp4 -af ebur128=peak=true -f null -`. The cut report lists every cut with its time and "ok" or what was fixed. Three passes at most.

### 7. Plan first, then cut

**What it does:** for a long recording, the editor says how it will cut before it cuts, so a wrong direction costs a paragraph, not an hour.

- **Seen in:** video-use (a 4 to 8 sentence strategy, confirmed before any cut); pireel (large edits wait for approval).
- **How we do it:** for anything over about 5 minutes of source, or a new kind of video, the editor writes the plan (shape, takes, length, captions, motion shots) in its reply and waits for the owner's yes.

### 8. Word masks

**What it does:** bleeps or mutes one spoken word (a client name, a part number under NDA) and hides it in the captions, without cutting the shot.

- **Seen in:** pireel (masks follow the word's real onset and decay).
- **How we do it:** silence the word's span from whisperX timings with an ffmpeg `volume=enable='between(t,a,b)':volume=0` filter (or a 1 kHz tone for a bleep), and replace the word in the caption file with a dash.

## Captions

### 9. Captions that read well

**What it does:** captions break at phrase boundaries, never mid-title, and stay on screen long enough to read.

- **Seen in:** hyperedit (a chunk ends at 5 words or at a 0.7 s pause); video-use (two-word punchy chunks for fast social clips, grown to three rather than flash a cue under 0.35 s; 4 to 7 words for explainers); pireel (a caption holds a whole clause and never splits a quote or a title).
- **How we do it:** from whisperX words, chunk by clause, 2 to 3 words a cue for Shorts and Reels, 4 to 7 for YouTube, no cue under 0.35 s. Burn with `caption.py --srt` or build them in HyperFrames (`captions.md`). Product names spelled as the project's records spell them.

### 10. Captions last, on the output timeline

**What it does:** captions sit above every overlay and line up after cuts.

- **Seen in:** video-use (subtitles are the last filter; caption times are re-based to the output timeline after cuts).
- **How we do it:** make the caption file from the cut output's own transcript, or re-base each word as `word.start - segment.start + segment.offset`; captions are the top layer, never a reserved band (`hyperframes/doctrine/captions-overlay.md`).

## Framing and screen recordings

### 11. Vertical reframing that keeps the face

**What it does:** turns a 16:9 talking head into 9:16 without cutting off the speaker, filling empty bands with the blurred picture.

- **Seen in:** free247editor (zoom-ins and reframing that keep the face clear; a horizontal version gets its own framing, not a crop); pireel (empty bands filled with the source's blurred picture, speaker reframed per shot).
- **How we do it:** `hf measure face` for the face position, then `fit.py in.mp4 --aspect 9:16 --width 1080 --fit crop` with the crop centred on it, or `--fit blur` for a screen recording that must stay whole.

### 12. Screen recordings (Neo)

**What it does:** handles a desktop recording's quirks: no microphone, variable frame rate, small text.

- **Seen in:** hyperedit (detects a recording whose audio is digital silence and says so instead of cutting it all away); pireel and free247editor (push-ins and zoom-ins on the part that matters).
- **How we do it:** check the audio level first (`ffmpeg -af volumedetect`); a silent track means the voice is a separate file to sync (`sync.py`). Conform variable frame rate to 30 fps (`ffmpeg/references/devices.md`). Punch in on the region being discussed with a HyperFrames scale tween or an ffmpeg crop, held long enough to read.

## Shorts and structure

### 13. Long video to Shorts

**What it does:** finds the moments in a long video worth a Short and cuts each to 9:16 with a hook.

- **Seen in:** hyperedit (ranks candidate spans, snaps them to sentence ends, removes overlaps, crops to vertical and burns a short hook into the first 3 s); pireel (shorts at chosen lengths, cut on clean sentence ends).
- **How we do it:** the scriptwriter or editor picks spans by meaning from `transcript.md` (`scenes.py --highlights` ranks by loudness only, so it is a hint, never the pick), snaps to sentence ends, then `fit.py --aspect 9:16` and a hook card from `graphics.py --template hook` or a HyperFrames title, inside the first 3 s.

### 14. Chapters

**What it does:** writes YouTube chapter times from the transcript.

- **Seen in:** hyperedit (chapter generation).
- **How we do it:** from the script's beats and the cut's transcript, one chapter line per beat (`0:00 Hook`), in the hand-off note for the owner's description. Never published by the editor.

## Sound

### 15. Music under speech, loudness on the final mix

**What it does:** music ducks under the voice, and loudness is measured on the file that ships.

- **Seen in:** pireel (a music bed that ducks under speech; loudness measured on the mix the export encodes); video-use (measure, never assume: integrated loudness, true peak, and level per section).
- **How we do it:** `audio.py in.mp4 --music bed.mp3 --duck`, then the platform target with `loudness.py` or `render.py --template`: YouTube and Shorts about -14 LUFS, true peak at or below -1 dBTP. Report the measured numbers, and say that no one has listened yet.

## Working together

### 16. Notes become standing rules

**What it does:** a lasting note from the owner ("always", "never", or the same note twice) becomes a rule applied to every future edit, so the editor learns a personal style.

- **Seen in:** free247editor (each lasting note saved as one rule with the person's exact words and the date; rules beat the saved style, which beats the house style); huashu-motion (preferences and lessons read before each film and gathered after it).
- **How we do it:** rules live in the project's `media/editing-rules.md` (one line each: the rule, the owner's words, the date). The editor reads it before every edit and adds a rule only from the owner's own note, saying "Saved as a rule: ...".

### 17. Point at a moment

**What it does:** the owner clicks a moment, drags across a stretch or circles part of the frame, and the agent knows exactly what is meant.

- **Seen in:** openfilm (its screening editor).
- **How we do it:** today the owner gives timestamps and the reviewer reports with timestamps (`0:12.4`). For the OS Flow app: a player that turns a click, range or box into a note with time and region.

### 18. Hand edits survive the agent

**What it does:** a change the owner makes by hand is kept when the agent rebuilds.

- **Seen in:** openfilm (hand edits saved as overrides beside the shot's code, re-applied after the agent rewrites it); pireel and HyperFrames (every change is a recorded command with one undo step per agent turn).
- **How we do it:** text, colours and swappable media are HyperFrames variables; before a change, `hf history --since mine` shows the owner's edits to build on, and `timeline` edits print receipts to undo with.

### 19. Hand off to a desktop editor

**What it does:** exports the cut as a timeline file the video editor can open in Premiere, Resolve or Final Cut.

- **Seen in:** pireel and openfilm (timeline XML with the media).
- **How we do it:** `render.py project.json --export-timeline edit.xml` (`.fcpxml` for Final Cut) beside the MP4.

## Quality gates

### 20. Gates before anyone watches

**What it does:** a draft passes fixed checks before it reaches the owner: a hook in the first 3 s, an energy shape (not a flat line), no cut-off text, no single-frame pops or dead stretches, and a cold review by someone who did not make it.

- **Seen in:** huashu-motion (real material before design, a rhythm sheet with a hook inside 3 s and a beat of stillness before the peak, a checker with zero errors, a frame-by-frame QA pass and contact sheets, then a cold review by another agent); video-use (a critic sub-agent that roasts the draft with timecodes before it is shown).
- **How we do it:** `hf check --json` with zero errors and `hf snapshot --review` for motion shots; `check.py out.mp4 --platform youtube` (or `reels`) and `look.py --tiles 3x2` for the edit; then the media-reviewer, in its own context, checks the cut against the script, the brand file and the platform rules.
