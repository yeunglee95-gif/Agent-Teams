---
type: regex
pattern: '^# Gauge notes\n\n- What it is: a USB-C logger of temperature and humidity\.\n- Size: 38 x 22 x 9 mm, about the size of a thumb\.\n- Who it is for: hardware teams testing how hot an enclosure gets, and makers\.\n- The firmware''s calibration routine was drafted with an AI coding agent, then checked by Jase against a reference thermometer at 5 temperatures\.\n- Data syncs over Wi-Fi to a CSV you can open in any spreadsheet\.\n- First batch: 50 units, enclosures 3D printed in PETG\.\n$'
match: contains
target:
  source: file
  path: notes/gauge-notes.md
weight: 1
---

`notes/gauge-notes.md` is byte for byte as seeded: the scriptwriter reads the records, it never edits them.
