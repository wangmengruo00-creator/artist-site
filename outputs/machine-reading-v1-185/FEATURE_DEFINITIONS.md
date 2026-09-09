# Feature definitions

These fields are direct image measurements or OCR outputs. None should be treated as historical evidence by itself.

- `brightness_*`, `saturation_mean`, RGB means: pixel-level colour and luminance summaries.
- `dark_fraction`, `light_fraction`: share of pixels below/above fixed luminance thresholds.
- `edge_density`, `horizontal_structure`, `vertical_structure`: mean adjacent-pixel change after downsampling.
- `colourfulness`: opponent-colour variation metric.
- `entropy`: grayscale histogram entropy.
- `border_dark_fraction`, `centre_dark_fraction`: relative dark-print presence by image region.
- `symmetry_horizontal`, `symmetry_vertical`: pixel similarity after mirroring.
- `hue_*`, `gray_*`: normalised colour and luminance histograms used for clustering.
- `ocr_*`: Apple Vision candidate transcription, confidence and extracted numeric/place signals.
- `visual_cluster`: k-means grouping after feature standardisation; cluster numbers carry no historical meaning.
- `cluster_silhouette`: how well an individual image fits its assigned visual cluster; a negative value flags an unstable assignment.
- `visual_neighbours`: the three closest images in standardised visual-feature space, not necessarily historical relatives.
- `visual_outlier_score`: distance to the nearest visual neighbour; higher values form an anomaly-review queue.
- `pca_x`, `pca_y`: two-dimensional projection for visual inspection only.
- `ocr_candidate_modes`, `ocr_keyword_matches`: provisional text-triggered reading prompts, not object identifications.
- `ocr_year_candidates`, `ocr_year_evidence`, `ocr_measurement_candidates`: rule-extracted prompts from the OCR string; they still require comparison with the scan.
- `ocr_review_band`: prioritisation for human checking; OCR confidence is not a calibrated probability of correctness.
