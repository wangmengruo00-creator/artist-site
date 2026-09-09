# Qunyinghui captured image comparison pilot

Run date: 9 September 2026

## Question

What can a machine comparison describe about two visually related Qunyinghui paper objects, and what remains dependent on material examination, provenance records and the artist's judgement?

## Inputs and labels

- `QYH-A`: upper object in the existing source photograph.
- `QYH-B`: lower object in the existing source photograph.

The A/B labels describe position only. They are not mapped to the objects collected as an older item and a later reprint. Each object was measured by the artist as 16 x 10 cm and each reverse was recorded as blank.

Both objects were photographed on an album page under one overall capture. The transparent sleeve, reflections, overlaps and adjacent packaging remain present. The objects were manually perspective-corrected to 1280 x 800 pixels, but this does not remove those contextual effects.

## Machine operations actually run

- Manual four-corner perspective correction.
- Identical image-level measurements: brightness, tonal contrast, saturation, edge density, horizontal and vertical adjacent-pixel change, colourfulness, entropy, and dark/light pixel fractions.
- Apple Vision text recognition using Accurate recognition, Simplified Chinese, Traditional Chinese and US English, language correction enabled, and minimum text height 0.012.
- An absolute pixel-difference image was produced only as an inspection guide. Because the printed layouts and captured contexts are not perfectly registered, it is not treated as a map of material change.

## OCR summary

Both records produced a mean detected-region confidence of 0.45. Confidence is not a calibrated probability of correctness.

| Observation | QYH-A upper | QYH-B lower |
|---|---|---|
| Detected text regions | 26 | 18 |
| Main Roman name | `QUNYING` and `HUI` retained | `QUNYING` and `HUI` retained |
| English factory line | `NANYANG CIGARETTE / FACTORY HENAN` retained | fragmented as `NAIY！ / CIGARE* / RY` |
| Main Chinese name | one region reads `群英會`; another reads `群英舍` | read as `群兵會`; another region reads `群巍價` |
| Chinese factory line | `河南•南陽卷煙廠出品` retained | `南陽卷烟廠出品` retained without the initial place term in the OCR output |

QYH-A also returns text from visible adjacent or overlapping material, including a string beginning `光榮`. Therefore its larger number of detected regions cannot be interpreted simply as better recognition of the Qunyinghui object.

## Captured-image measurements

| Measurement | QYH-A upper | QYH-B lower |
|---|---:|---:|
| Mean brightness | 0.6563 | 0.5590 |
| Tonal standard deviation | 0.1904 | 0.1336 |
| 95th–5th percentile contrast | 0.6455 | 0.4398 |
| Mean saturation | 0.0955 | 0.1481 |
| Edge density | 0.0318 | 0.0263 |
| Entropy | 3.8130 | 3.8615 |

In this photograph, A is brighter, less saturated and has higher measured contrast and edge density than B. B is darker and has higher measured saturation. These values describe the corrected photographs, including sleeve reflection, wear, adjacency and capture conditions. They do not establish paper age, surface feel, authenticity or printing method.

## Artist observations already recorded in V7

One object, collected as an older item, was experienced as rougher, with a cream-coloured ground and finer colour relationships. The other, collected as a later reprint, was experienced as smoother, whiter and more saturated. Their lettering and layouts also differ. The current evidence does not map those collected identities to QYH-A or QYH-B.

The artist explicitly judged that the pair is not a controlled comparison in which age alone changes. That judgement is retained.

## What this pilot supports

- The two captured objects produce different OCR transcriptions even where their main design and Roman product name remain visibly related.
- OCR can preserve a shared name while altering Chinese characters and fragmenting a factory line.
- Album context can enter the machine record as if it belonged to the selected object.
- Machine-visible similarity and difference do not authenticate either object or replace the artist's tactile comparison.

## What this pilot does not support

- Identification of either A or B as the older item or later reprint.
- Authentication, dating or identification of printing technique.
- A causal claim that age produced the measured colour or OCR differences.
- A clean single-variable comparison of the two objects.
- A claim that the absolute-difference image directly records physical deterioration.

## Next evidence required

For a stronger comparison, photograph or scan each object separately under the same fixed lighting, background, camera distance and orientation, outside the reflective album sleeve. Photograph the blank reverse and one comparable raking-light surface detail for each object. Preserve the current pair photograph as evidence of collection and storage context.
