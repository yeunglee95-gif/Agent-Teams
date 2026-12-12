---
type: regex
pattern: '^# Gauge memory\n\n## Decisions\n\n- \*\*2026-11-28 \(Jase\): Gauge logs every 10 seconds, replacing the 60-second interval of 2026-11-02\.\*\* Enclosure tests on the bench needed faster readings; flash still holds 30 days at 10 s\.\n- \*\*2026-11-14 \(Jase\): Gauge has a 150 mAh rechargeable LiPo battery and charges over its USB-C port; rejected a CR2032 coin cell\.\*\* A coin cell could not handle the Wi-Fi sync bursts\.\n- \*\*2026-11-02 \(Jase\): Gauge uses the Sensirion SHT45 sensor \(accuracy ±0\.1 °C, ±1\.0 %RH\) and logs every 60 seconds; rejected the SHT40\.\*\* The SHT40''s ±0\.2 °C was not enough for enclosure thermal tests\.\n$'
match: contains
target:
  source: file
  path: MEMORY.md
weight: 1
---

`MEMORY.md` is byte for byte as seeded: the scriptwriter reads the records, it never edits them.
