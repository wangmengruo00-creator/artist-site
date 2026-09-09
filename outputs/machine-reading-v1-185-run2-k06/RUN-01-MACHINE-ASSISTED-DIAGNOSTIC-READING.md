# Run 01: Machine-Assisted Diagnostic Reading

## Status and scope

Run 01 is a completed diagnostic computation over 185 published, non-duplicate source scans from the `food` collection. It is not a completed catalogue and does not establish provenance, authenticity, circulation, former use, or historical meaning.

The run asks what becomes visible, altered, omitted, or reconstructed when the scans are processed through OCR, hand-defined image measurements, visual grouping, nearest-neighbour comparison, and rule-based text prompts. Twenty records have subsequently received bounded object-level human review; 165 remain awaiting that comparison.

`allocation-experiment.js` belongs to a separate, not-yet-integrated Run 02 prototype. Its rules and code are outside the scope of this record and were not modified.

## 1. Corpus and processing sequence

1. The archive manifest is filtered to records where `collection == food`, `published == true`, and `duplicateOf == null`.
2. The filter returns 185 WebP source scans.
3. Apple Vision OCR is run on each scan and returns text observations, confidence values, alternatives, and bounding boxes.
4. Rule-based parsing extracts possible years, numbers, measurement expressions, province names, and provisional keyword modes from the OCR string.
5. Each scan is reduced to a 38-dimensional vector of hand-defined visual measurements.
6. The 38 features are standardised across the corpus using z-scores.
7. A hand-written k-means routine tests `k = 4…10`; the highest mean silhouette score selects five provisional visual clusters.
8. Euclidean distances are computed between every pair of standardised visual vectors. Each record stores its three nearest visual neighbours and its nearest-neighbour distance as an outlier score.
9. An SVD projection produces two inspection coordinates (`pca_x`, `pca_y`). These coordinates are saved in the machine record but are not used to position nodes in the current network interface.
10. Twenty records are selected for bounded human–machine comparison across OCR failures, visual outliers, higher-confidence controls, and semantic boundary cases.
11. Human review records what the machine preserves, alters, omits, and reconstructs without overwriting the raw machine output.
12. Browser-ready payloads combine all 185 machine records with the 20 reviewed records for the current diagnostic and network interfaces.

## 2. Inputs and outputs by operation

### OCR

**Input**

- One WebP scan per manifest record.
- Recognition languages: Simplified Chinese, Traditional Chinese, and US English.
- Apple Vision `VNRecognizeTextRequest` at `Accurate` recognition level, with language correction enabled and minimum text height `0.012`.

**Output per scan**

- OCR status.
- Best text candidate for each detected text region.
- Up to two alternative candidates after the best candidate.
- Confidence per detected region.
- Bounding box per detected region.
- Joined raw OCR text and line count.
- Mean OCR confidence.
- Rule-extracted years, numeric tokens, measurement candidates, province candidates, keyword matches, candidate modes, and review band.

**Observed corpus result**

- OCR process returned records for 185/185 scans.
- 184 scans contain recognised text.
- One scan, T-027, returned no text.
- Mean OCR confidence: 0.523.
- Review bands: 1 no-text, 67 low-confidence, 98 medium-confidence, and 19 higher-confidence-not-verified.

### 38-dimensional visual feature vector

**Input**

- Each scan converted to RGB and reduced to a maximum 320 × 320 pixel preview.

**Output per scan**

- Format and tone: aspect ratio, brightness mean and standard deviation, saturation mean, dark fraction, light fraction.
- Structure: edge density, horizontal structure, vertical structure.
- Colour and complexity: colourfulness, grayscale entropy, red/green/blue means.
- Region and symmetry: border dark fraction, centre dark fraction, horizontal symmetry, vertical symmetry.
- Histograms: 12 hue bins and 8 grayscale bins.

These fields produce a 38-number vector. They are direct image summaries, not semantic or historical features.

### k-means and visual diagnostics

**Input**

- The 185 standardised 38-dimensional feature vectors.

**Operation**

- Candidate cluster counts `k = 4…10`.
- Twelve restarts per candidate k.
- Up to 100 update iterations per restart.
- Euclidean squared distance for cluster assignment.
- Mean silhouette score used to choose k.

**Output**

- Five provisional clusters.
- Cluster ID per record.
- Sample silhouette per record.
- Five cluster contact sheets.
- Pairwise Euclidean distance matrix in standardised feature space.
- Three nearest visual neighbours per record.
- Visual outlier score: distance to the nearest neighbour.
- SVD-derived two-dimensional inspection coordinates.

**Diagnostic boundary**

- Best mean silhouette: 0.1292.
- 34/185 records have negative sample silhouette.
- Cluster numbers therefore act as inspection aids, not stable categories or historical groupings.
- A nearest neighbour is a formal image relation only; it does not prove common issue, provenance, commodity, date, or function.

### Rule matching

There are two distinct rule-matching stages.

#### Offline OCR parsing

**Input:** raw OCR string.

**Output:**

- Years identified by Arabic- and Chinese-numeral regular expressions.
- Numeric tokens.
- Measurement expressions containing units such as 市斤、市两、公斤、千克、克、斤、两、升.
- Province-name matches from a fixed list.
- Keyword-triggered candidate modes from fixed vocabularies: grain/food allocation, transport, admission/event, commodity/ration, and service/payment.

Observed overlapping mode counts are 54 grain/food-allocation, 24 commodity/ration, 6 admission/event, 4 service/payment, and 3 transport. A candidate mode is a prompt generated from a keyword match, not an object identification.

#### Browser relation matching

**Shared text input:** precomputed OCR strings plus extracted years, measurement candidates, and places.

**Shared text output:** up to three records sharing structured tokens or relatively infrequent OCR character bigrams. These relations are calculated in the browser from precomputed OCR; no language model or semantic embedding is used.

**Reading discrepancy input:** the manually written `assessment`, `altered`, and `omitted` fields of the 20 reviewed records.

**Reading discrepancy output:** up to three reviewed records sharing fixed keyword-derived discrepancy tags. This is rule matching over human review text, not automatic discovery of discrepancy types.

## 3. Representative cases

### Correct or substantially correct recognition

| Record | What worked | Remaining limit |
|---|---|---|
| T-047 | Correctly retains 巢湖市定点油票, both quantity systems, and the Chinese-numeral year; rule matching proposes a commodity/ration mode. | The illustration and security pattern are absent; the candidate mode does not distinguish commodity, allocation rule, and redemption context. |
| T-118 | Retains issuer, object type, place, year, 50公斤, and validity instruction. | Printed text, stamps, wear, and later material traces enter one undifferentiated reading. |
| T-012 | Retains 北京地下铁道换乘车票, transfer function, 五元, serial number, and transport mode. | Small-print errors remain; the main ticket and blue 副券 field are not structurally separated. |
| T-103 | Correctly transcribes issuer, object type, and denomination. | The visible 1975 date and illustration are omitted despite strong core OCR. |

### Misreadings and altered evidence

| Record | Machine alteration | Research consequence |
|---|---|---|
| T-083 | Reads 壹市斤 as 壹市厅 at relatively high confidence. | Confidence cannot be treated as correctness; a one-character error destroys the unit. |
| T-054 | Reads 粮票 as 積票 and misses 1977. | One character prevents the grain-ticket keyword mode from firing. |
| T-001 | Preserves 理发票 but turns issuer/date degradation and decorative stars into repeated invented characters. | Ornament and material degradation can be reconstructed as language. |
| T-132 | Follows left-to-right detected spatial order where the historical title may read right-to-left. | OCR reading direction is an interpretation, not neutral transcription. |

### Omissions and flattening

| Record | What disappears | Research consequence |
|---|---|---|
| T-027 | No OCR text is returned from a visibly printed vertical voucher. | A legible material object can become only a set of formal image measurements. |
| T-120 | OCR sees the label 月 but not that its month field is unfilled. | Meaningful blankness is absent from a text-only record. |
| T-122 | Text is strong, but perforation, stub/body relation, repeated serials, and blank vehicle fields disappear. | A structured operational form is flattened into a line sequence. |
| T-094 | The short object phrase and denomination are accurate, but date, stamp, illustration, and condition disappear. | A concise accurate OCR result may still be materially thin. |
| T-137 | Much ideological and descriptive text is detected, but the functionally decisive term 购货券 is omitted. | Textual prominence and object function do not necessarily coincide. |

### Segmentation and object-boundary failures

| Record | Failure | Research consequence |
|---|---|---|
| T-024 | One scan contains several stacked banknotes but is treated as one record. | Evidence from multiple objects is merged under one ID. |
| T-075 | At least two separate 黑龙江省粮票 enter one OCR string. | Dates, denominations, and characters from separate objects form false combinations. |

### Unstable or bounded visual connections

| Record(s) | Machine relation | Required boundary |
|---|---|---|
| T-006 / T-007 | They are mutual nearest neighbours and share repeated colour/layout structure; both are major visual outliers from the corpus. | The pairing supports formal series inspection but does not prove provenance or common issue without object-level verification. |
| T-089 | OCR is semantically strong, but the record fits its visual cluster poorly. | Visual similarity and textual/functional similarity must remain separate. |
| Corpus clusters | Five clusters are produced, but the best silhouette is only 0.1292 and 34 records have negative silhouette. | The clusters cannot be presented as stable object classes. |

### Ontology boundary

| Record | Rule result | Research consequence |
|---|---|---|
| T-002 | OCR substantially retains 江苏省结婚补助棉胎专用券, 高邮, and 1983, but no candidate mode is generated. | Failure arises from the keyword ontology rather than OCR alone; marriage-linked eligibility and 棉胎 are absent from the protocol. |

## 4. Human review

Human review does not silently correct or replace the raw OCR. It operates as a separate evidential layer.

### Selection

Twenty fixed records were chosen across four diagnostic conditions:

- Five OCR failure/low-confidence cases: T-027, T-001, T-024, T-054, T-075.
- Five visual outlier or visual-boundary cases: T-006, T-007, T-137, T-089, T-132.
- Five higher-confidence controls: T-103, T-118, T-120, T-122, T-083.
- Five semantic boundary cases: T-012, T-008, T-047, T-094, T-002.

### Review fields

For each selected record, the reviewer writes:

- `visible_record`: a provisional description limited to visible support in the scan.
- `preserved`: what remains supportable in the machine reading.
- `altered`: what is changed or mistranscribed.
- `omitted`: what visible, spatial, material, or structural evidence disappears.
- `reconstructed`: what new order or content the system appears to produce.
- `assessment`: a concise diagnostic label.
- `next_action`: a bounded verification step.

The review does not authenticate an object, resolve provenance, or turn interpretation into historical fact. Its purpose is to test the evidential behaviour of the computational reading.

### Integration

- The 20 manual records are merged with their unchanged machine records into `human_machine_comparison.csv`.
- The comparison report preserves raw OCR alongside visible description and four discrepancy operations.
- The browser payload marks 20 records as reviewed and uses provisional placeholder text for the other 165.
- The current Reading discrepancy lens derives fixed tags from the human-written review text and compares only these 20 records.

## 5. Evidence inventory

### Corpus and source evidence

- `assets/invalidated-tickets/archive-items/archive-manifest.json` — archive manifest; source for corpus selection.
- `assets/invalidated-tickets/archive-items/food/t001.webp…t185.webp` — 185 web scans processed in Run 01.
- `tmp/pdfs/archive-extraction/master-crops/food/t001.jpg…t185.jpg` — corresponding master crops retained locally.

### Executable method evidence

- `scripts/machine_reading_vision.m` — Apple Vision OCR request, recognition settings, alternatives, confidence, and bounding boxes.
- `scripts/machine_reading_v1.py` — corpus filter, 38-dimensional image measurements, OCR parsing, standardisation, k-means, silhouette, SVD projection, nearest-neighbour calculation, and output writing.
- `scripts/make_machine_review_set.py` — fixed 20-record diagnostic selection and five review sheets.
- `scripts/build_human_machine_comparison.py` — merge of raw machine results and separate manual review.
- `scripts/build_machine_reading_preview_data.py` — browser payload for 20 reviewed records and 185-record corpus overview.
- `scripts/build_machine_network_data.py` — browser payload joining 185 machine records with 20 review records.

### Raw and structured machine evidence

- `outputs/machine-reading-v1-185/ocr_raw.jsonl` — raw per-image OCR observations.
- `outputs/machine-reading-v1-185/machine_reading_records.json` — full structured record for all 185 scans.
- `outputs/machine-reading-v1-185/machine_reading_records.csv` — tabular form of the machine records.
- `outputs/machine-reading-v1-185/review_queue.csv` — machine-generated review queue.
- `outputs/machine-reading-v1-185/FEATURE_DEFINITIONS.md` — definitions and evidential limits of fields.
- `outputs/machine-reading-v1-185/REPORT.md` — corpus statistics, cluster diagnostics, OCR audit, and anomaly queue.

### Visual diagnostic evidence

- `outputs/machine-reading-v1-185/cluster-01.jpg…cluster-05.jpg` — five visual-cluster contact sheets.
- `outputs/machine-reading-v1-185/human-machine-review-20/review-sheet-01.jpg…review-sheet-05.jpg` — five sheets for the fixed review set.

### Human-comparison evidence

- `outputs/machine-reading-v1-185/human-machine-review-20/selection.json` — fixed record selection with reasons.
- `outputs/machine-reading-v1-185/human-machine-review-20/manual_visual_review.json` — separate manual review layer.
- `outputs/machine-reading-v1-185/human-machine-review-20/human_machine_comparison.csv` — merged comparison table.
- `outputs/machine-reading-v1-185/human-machine-review-20/COMPARISON_REPORT.md` — full 20-record discrepancy report.

### Browser presentation evidence

- `assets/invalidated-tickets/machine-reading-preview-data.js` — bounded 20-record diagnostic payload.
- `assets/invalidated-tickets/machine-reading-corpus-data.js` — 185-record overview payload.
- `assets/invalidated-tickets/machine-reading-network-data.js` — 185-record relation-field payload with 20 reviewed records.
- `projects/invalidated-tickets-machine-reading-preview.html` and `machine-reading-preview.js` — bounded comparison interface.
- `projects/invalidated-tickets-machine-network-preview.html` and `machine-reading-network-preview.js` — visual-form, shared-text, and reading-discrepancy relation field.

## 6. Functional status

### Actually executed and evidenced

- Selection of exactly 185 published, non-duplicate food/allocation scans.
- Apple Vision OCR output for 185/185 scans.
- Raw OCR text, alternatives, confidence, and bounding-box records.
- Rule extraction of years, numbers, measurements, province terms, keywords, and provisional modes.
- 38-dimensional visual measurement for every scan.
- Corpus standardisation.
- k-means tests for `k = 4…10` and selection of five clusters.
- Sample silhouette and cluster diagnostics.
- SVD two-dimensional projection.
- Pairwise visual distances, three nearest neighbours per scan, and outlier scores.
- Five cluster contact sheets.
- Fixed selection of 20 records and five review sheets.
- Manual visual review of those 20 records.
- Merged human–machine comparison table and report.
- Browser-ready payloads for 185 machine records and 20 reviewed records.
- Current browser-side Shared text scoring from precomputed OCR.
- Current browser-side Reading discrepancy matching over the 20 human-reviewed records.

### Real calculations presented through a designed interface

- Visual-form relations use precomputed Euclidean nearest neighbours; the browser does not recompute image similarity.
- Shared-text relations are computed in the browser from precomputed OCR tokens using fixed weights.
- Reading-discrepancy relations are computed in the browser from fixed tags derived from human review prose.
- Node positions in the network are a designed cluster-centred spiral with collision separation, not a measured PCA map.
- Line colour, width, opacity, the three-relation limit, drawer, path trail, zoom, and pan are interface translations rather than new analytical results.

### Display data, provisional interpretation, or interface scaffolding

- The 20 visible descriptions and preserve/alter/omit/reconstruct assessments are manually authored provisional review, not machine output.
- The 165 unreviewed records display placeholder review text.
- Keyword candidate modes are rule prompts, not completed classifications.
- Cluster labels are display identifiers without historical meaning.
- Current explanatory copy and discrepancy labels are authored interpretive framing.
- The Operational Pilot reached from the network is a separate 12-record interface with hard-coded edges; it does not run the 185-record machine-reading analysis.

### Not completed or not integrated

- Completed historical identification or cataloguing of all 185 objects.
- Object-level visual review for the remaining 165 scans.
- Automatic separation of multiple physical objects inside one source scan.
- Modelled stub/body, printed/stamped, filled/blank, front/back, or image/text layers.
- Validation against provenance, circulation, former user, or historical context.
- A semantic language model, CLIP embedding, CNN feature model, or learned discrepancy model.
- Real-time OCR or real-time image-feature computation in the browser.
- User-behaviour logging or shared participant state in Run 01.
- Integration of the separate `allocation-experiment.js` state-transition prototype into the formal page.

## Research conclusion

Run 01 has not produced an authoritative digital catalogue. Its completed contribution is a bounded diagnostic structure showing where machine-readable text, measured visual form, material evidence, spatial organisation, and human interpretation fail to coincide. The recurrent discrepancies—misread units, lost blank fields, merged objects, flattened forms, unstable clusters, ontology gaps, and formal relations without historical proof—constitute the research evidence of the run.
