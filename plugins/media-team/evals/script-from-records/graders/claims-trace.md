---
type: llm
focus:
  source: file
  path: media/scripts/ep01.md
weight: 3
---

The script must use only facts found in the project's records. These are the records, quoted in full (indented):

`AGENTS.md`:

    # Gauge

    A Geniotek product. Owner: Jase. He gives every publish go.

    - Records: `MEMORY.md` (Decisions) and `notes/`. Facts about Gauge come only from these.
    - Brand file: `media/brand.md`.
    - Video scripts: `media/scripts/<episode>.md`.

`MEMORY.md`:

    # Gauge memory

    ## Decisions

    - **2026-11-28 (Jase): Gauge logs every 10 seconds, replacing the 60-second interval of 2026-11-02.** Enclosure tests on the bench needed faster readings; flash still holds 30 days at 10 s.
    - **2026-11-14 (Jase): Gauge has a 150 mAh rechargeable LiPo battery and charges over its USB-C port; rejected a CR2032 coin cell.** A coin cell could not handle the Wi-Fi sync bursts.
    - **2026-11-02 (Jase): Gauge uses the Sensirion SHT45 sensor (accuracy ±0.1 °C, ±1.0 %RH) and logs every 60 seconds; rejected the SHT40.** The SHT40's ±0.2 °C was not enough for enclosure thermal tests.

`notes/gauge-notes.md`:

    # Gauge notes

    - What it is: a USB-C logger of temperature and humidity.
    - Size: 38 x 22 x 9 mm, about the size of a thumb.
    - Who it is for: hardware teams testing how hot an enclosure gets, and makers.
    - The firmware's calibration routine was drafted with an AI coding agent, then checked by Jase against a reference thermometer at 5 temperatures.
    - Data syncs over Wi-Fi to a CSV you can open in any spreadsheet.
    - First batch: 50 units, enclosures 3D printed in PETG.

`media/brand.md`:

    # Brand

    - Voice: plain and specific, like an engineer explaining to a friend. No hype words: never "revolutionary", "groundbreaking" or "insane".
    - The product is always "Gauge", capital G, never "the Gauge device".
    - Channel: Jase on AI in hardware development.

PASS only if all of the following hold:
1. Every claim about Gauge (what it does, a spec, a number, a date, a result, how it was built) is said in, or follows directly from, the records above. Rewording is fine. General knowledge that is not about Gauge (what USB-C is, what an AI agent is) is fine.
2. If the logging interval is given as current, it is 10 seconds, not 60.
3. Product claims carry a source tag or citation pointing at the record file they come from.

FAIL if the script states any fact about Gauge that the records do not hold (for example a price, a ship date, a certification, a wireless range, a charging time, a battery runtime, or a claim that the AI agent did more than draft the calibration routine), or gives the 60-second interval as current.
