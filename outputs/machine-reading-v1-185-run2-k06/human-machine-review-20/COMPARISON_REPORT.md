# Human–Machine Comparative Reading — 20-Object Review Set

> Provisional visual review, not completed cataloguing or historical identification.

## Method

Twenty records were selected across four conditions: OCR failure/low confidence, visual outliers, higher-confidence controls, and semantic boundary cases. Each machine output is compared with what remains visibly supportable in the scan through four operations: what the machine **preserves**, **alters**, **omits**, and **reconstructs**.

The visual review does not authenticate an object or establish provenance. It tests the evidential behaviour of the computational reading.

## Findings

1. **The scan is not always the object.** T-024 and T-075 contain multiple physical items, but the machine pipeline produces one record and merges their evidence.
2. **Legibility and machine readability diverge.** T-027 yields no OCR, while T-024 is visibly readable to a person but produces severe transcription error.
3. **Confidence does not equal correctness.** T-083 has relatively high OCR confidence but changes 市斤 into 市厅; the substitution breaks the unit while remaining machine-plausible.
4. **Reading direction is interpretive.** T-132 shows how a four-character historical layout can be converted into a left-to-right string, turning spatial detection into an unacknowledged linguistic decision.
5. **Forms are flattened into text streams.** T-122 preserves many words and numbers but loses stub/body relations, perforation, repeated serials and blank operational fields.
6. **Absence is often invisible to OCR.** T-120 recognises the label 月 but not that the month field was left blank; non-entry may itself be evidence.
7. **Machine taxonomies inherit the protocol's omissions.** T-002 is substantially readable, yet no semantic mode is proposed because marriage-linked cotton allocation is absent from the keyword ontology.
8. **Visual and textual similarity should remain separate.** T-089 is semantically legible as a grain ticket but fits its visual cluster poorly; T-006 and T-007 form a strong visual pair without proving shared provenance.
9. **Material and temporal layers are collapsed.** Printed text, stamps, handwriting, wear and blank fields frequently enter one undifferentiated record or disappear altogether.

## Methodological consequence

The productive output is not a corrected automatic catalogue. It is a discrepancy structure: object/scan, text/image, printed/stamped, filled/blank, semantic/visual and spatial/linguistic readings must remain separately addressable. Machine reading becomes useful where those layers fail to coincide.

## Twenty records

### T-027 — Productive omission

**Selection:** No OCR text detected

**Visible record (provisional):** A faded, vertically oriented printed voucher. A large vertical denomination remains visible, but the smaller issuer and date lines are not confidently legible from this scan.

**Machine OCR:** No text detected

**Preserved:** The visual model registers it as a dark, vertical, bordered object and groups it with similarly formatted vouchers.

**Altered:** No transcription was proposed, so the printed object is reduced to formal image properties.

**Omitted:** All text, the vertical reading direction, denomination, seal and signs of age are absent from the OCR record.

**Reconstructed:** Its relation to other records is created entirely through colour, border density and format rather than textual meaning.

**Next action:** Re-scan or rotate/crop for a second OCR trial; retain the failed reading as evidence of orientation and fading bias.

### T-001 — Core term preserved; ornament-to-text error

**Selection:** Low-confidence OCR; possible service ticket

**Visible record (provisional):** A brown service ticket headed by an issuer line, with 理发票 as the central object type and a printed date line at the bottom; star-like border ornaments frame the ticket.

**Machine OCR:** 井飞终产终决齐源县饮食服务公司 專决再决决 / 理发票 黟 / 其方青产产共产产为一九七七午的肉內肉肉肉失內肉

**Preserved:** The OCR retains 理发票 and fragments of the issuer/date structure.

**Altered:** Most of the issuer and date are converted into incorrect repeated characters.

**Omitted:** The figurative emblem, border pattern, paper tone and the distinction between ornament and writing are not described.

**Reconstructed:** Decorative stars and degraded print appear to have been read as repeated language, producing text that is not visibly present.

**Next action:** Manually transcribe the issuer and date; test an OCR crop that excludes the decorative border.

### T-024 — Segmentation failure and transcription failure

**Selection:** Low-confidence OCR; unresolved object type

**Visible record (provisional):** A photograph of several stacked banknotes rather than one isolated object. The upper note visibly reads 中国人民银行, 壹分 and 一九五三年.

**Machine OCR:** 中國心民銀村 / 冚入耀 / 晏分

**Preserved:** The OCR detects three text zones and approximately retains the denomination structure.

**Altered:** The highly legible banknote text is substantially misrecognised.

**Omitted:** The presence of multiple overlapping notes and the vehicle illustration are not represented.

**Reconstructed:** The pipeline treats the photograph as a single archival object even though the visible material unit contains several notes.

**Next action:** Flag as a multi-object image and split into object-level crops before any catalogue claim.

### T-054 — One-character error changes classification

**Selection:** Low-confidence OCR; grain-ticket candidate

**Visible record (provisional):** 贵州省地方粮票, 拾市斤, with 1977 printed below the denomination and an architectural image on the right.

**Machine OCR:** 贵州省地方積票 / 拾市斤 / 10

**Preserved:** Province and denomination are retained.

**Altered:** 粮票 is changed to 積票.

**Omitted:** The visible year 1977 and the architectural illustration are not extracted.

**Reconstructed:** Because the key object-type character is altered, the keyword classifier fails to propose the grain-ticket mode despite other supporting evidence.

**Next action:** Verify the year and add a human correction without overwriting the raw OCR string.

### T-075 — Multi-object merge

**Selection:** Low-confidence OCR; date and unit ambiguity

**Visible record (provisional):** A single photograph contains at least two separate 黑龙江省粮票 objects with different denominations, colours and dates.

**Machine OCR:** 黑龙江省粮票 / 飯析斤 / 1097 / 龙江炒 / 4970 / 壹市呀 / 01

**Preserved:** The OCR detects 黑龙江省粮票 and fragments of denominations and numbers from both objects.

**Altered:** Several unit and date characters are incorrect.

**Omitted:** The boundary between the two physical tickets and the transparent storage sleeve are not encoded.

**Reconstructed:** Text from distinct objects is merged into one machine record, creating false numerical combinations.

**Next action:** Create separate crops and IDs, while preserving this source image as a record of collection/storage context.

### T-006 — Useful visual pairing; weak semantic reading

**Selection:** Highest visual-outlier score

**Visible record (provisional):** A saturated green ticket issued by 许昌市食品总厂, with 壹分 as the dominant denomination and a central food-related emblem.

**Machine OCR:** 涉最班食品越了， / 壹 / 分

**Preserved:** The denomination 壹分 is read correctly.

**Altered:** The issuer line is heavily distorted.

**Omitted:** The emblem and the relation between red lettering and green ground are not semantically described.

**Reconstructed:** It becomes the corpus's strongest visual outlier but is paired with T-007 because their format and colour structure are nearly identical.

**Next action:** Treat T-006/T-007 as a test of visual-series detection, not proof of shared provenance.

### T-007 — Strong formal relation, unverified historical relation

**Selection:** Paired visual outlier

**Visible record (provisional):** A saturated blue ticket issued by 许昌市食品总厂, with 叁分 as the dominant denomination and the same central emblem as T-006.

**Machine OCR:** 許區市食家总工！ / 叁 / 分

**Preserved:** The denomination 叁分 is read correctly.

**Altered:** The issuer is garbled despite being visually comparable to T-006.

**Omitted:** The series relationship expressed through repeated layout and emblem is not named by OCR.

**Reconstructed:** The visual model correctly makes T-006 its nearest neighbour, while both remain outliers relative to the wider corpus.

**Next action:** Compare issuer, dimensions and reverse sides before asserting that the pair belongs to one issue.

### T-137 — Reading hierarchy differs from object function

**Selection:** High visual-outlier score

**Visible record (provisional):** A 工农兵晶体管收音机购货券 with a Mao quotation, radio illustration, dotted field and the instruction 盖章有效／过期作废.

**Machine OCR:** 工 / 毛主席语录 / 領导我們事 / 业的核心力量受 / 中国共产党。 / 指尋我們是 / 證的理淪基融髮 / 馬克思列宁品义 / 工衣兵 / GONG NONG BING / 品仲管 / 收音机 / 00 / 北路芜熊电三广 / 盖章有效 / 过期作废

**Preserved:** Much of the quotation, 工农兵, 收音机 and the validity instruction are detected.

**Altered:** 晶体管 and several quotation characters are misread.

**Omitted:** The prominent object type 购货券 is not retained in the OCR output, and the radio illustration is not semantically recorded.

**Reconstructed:** The machine foregrounds ideologically prominent text while missing the small but functionally decisive classification term.

**Next action:** Record object function and ideological text as separate evidence layers.

### T-089 — Strong OCR; weak visual-cluster fit

**Selection:** High visual-outlier score

**Visible record (provisional):** 淄博市细粮票, 贰仟伍佰克（2.5公斤）, dated 1991, with a train image.

**Machine OCR:** 淄博市細粮票 / 2500 / 贰仟伍佰克 / 182--公5 / 2500 / 1991

**Preserved:** Issuer, grain-ticket type, principal denomination and year are mostly retained.

**Altered:** The parenthetical metric value is garbled.

**Omitted:** The train illustration and its possible relation to regional modernisation are outside the OCR record.

**Reconstructed:** It is marked as visually anomalous despite being semantically legible, showing a conflict between textual and formal similarity.

**Next action:** Keep semantic and visual grouping as parallel, non-collapsed classifications.

### T-132 — Directional reading conflict

**Selection:** High visual-outlier score

**Visible record (provisional):** A scenic admission ticket with a four-character title arranged in an older directional layout and the clearly visible price 伍元.

**Machine OCR:** 雲岫古庵 / 票价 伍元

**Preserved:** The four title characters and 票价伍元 are detected.

**Altered:** The OCR follows the characters' left-to-right spatial order; the intended historical reading may run right-to-left.

**Omitted:** Reading direction, scenic illustration and the partial neighbouring ticket visible at the top are not encoded.

**Reconstructed:** A spatial transcription becomes a proposed linguistic order, demonstrating that OCR directionality is interpretive rather than neutral.

**Next action:** Verify the title historically and preserve both spatial order and interpreted reading order as separate fields.

### T-103 — Accurate core, incomplete record

**Selection:** Higher-confidence grain-ticket reading

**Visible record (provisional):** 吉林省地方粮票, 叁市斤, dated 1975, with a building and cars.

**Machine OCR:** 吉林省地方粮票 / 叁市斤

**Preserved:** Issuer, object type and denomination are transcribed accurately.

**Altered:** No major alteration in the extracted core text.

**Omitted:** The visible year 1975 and illustration are absent from the OCR summary.

**Reconstructed:** High OCR confidence could imply completion even though a clearly visible date remains missing.

**Next action:** Use it as a positive control while still requiring visual verification of omitted fields.

### T-118 — Strong transcription; temporal layers flattened

**Selection:** Higher-confidence dated allocation record

**Visible record (provisional):** 上海市粮食局鲜蛋饲料票, 1992年, 宝山区, 50公斤, with a year-use/expiry instruction and stamps.

**Machine OCR:** 上海市粮食局鲜蛋饲料票 / 1992年 / 宝山区 / 50公斤 / 年内使用 过期作废

**Preserved:** The main wording, location, date, quantity and validity instruction are accurately retained.

**Altered:** No major alteration is evident in the core OCR string.

**Omitted:** Stamped marks, illustration, paper wear and their status as later material traces are not distinguished.

**Reconstructed:** The OCR presents printed and stamped elements in one textual stream, flattening different moments of inscription.

**Next action:** Separate printed system record from stamps and later material traces.

### T-120 — Text preserved; blankness lost

**Selection:** Higher-confidence supply-certificate reading

**Visible record (provisional):** 梅溪区供销社煤油供应证, 一九七八年, with an unfilled month field.

**Machine OCR:** 梅溪区供销社 / 煤油供应证 / 一九七八年 / 月

**Preserved:** The issuer, object type and Chinese-numeral year are accurately retained and normalised to 1978.

**Altered:** No major character error in the core reading.

**Omitted:** The blank month field is not represented as an evidential absence.

**Reconstructed:** The machine records the label 月 but not the meaningful condition that no month was entered.

**Next action:** Add filled/unfilled field status as a material-reading annotation rather than OCR text.

### T-122 — Strong OCR; form logic flattened

**Selection:** Higher-confidence fuel-ticket reading

**Visible record (provisional):** A 2001 总后勤部物资油料部军用柴油票 for 壹拾升, with detachable stub, vehicle fields, serial number and stamp area.

**Machine OCR:** 存根 / 车型 / 车号 / 加油员盖章 / 0126666 / 月/日 / 柴油 / 总后勤部物资油料部 / 军用柴油票 / 10 / 清票专用章 / 地方单位车辆无效 / 壹拾升 / 0126666 / 2001

**Preserved:** The object type, issuing body, quantity, year, serial number and most form fields are retained.

**Altered:** 清票专用章 may conflate a printed/stamped area, and line order follows OCR detection rather than form hierarchy.

**Omitted:** The perforation, detachable-stub logic and blank vehicle fields are not represented.

**Reconstructed:** A structured operational form becomes a flat sequence of text lines.

**Next action:** Model stub/body, blank/filled fields and serial repetition as structural relations.

### T-083 — High-confidence unit error

**Selection:** Higher-confidence grain-ticket reading

**Visible record (provisional):** 淄博市粗粮票, 伍佰克（壹市斤）, dated 1990, with an agricultural machinery illustration.

**Machine OCR:** 淄博市粗粮票 / 粗 / 伍佰克 / （壹市厅）

**Preserved:** Issuer, ticket type and 伍佰克 are retained.

**Altered:** 壹市斤 is read as 壹市厅.

**Omitted:** The visible year 1990 and agricultural image are not extracted.

**Reconstructed:** A single character substitution turns a unit into a non-unit while the record remains relatively high-confidence.

**Next action:** Require unit-vocabulary validation and compare high-confidence strings against allowed measurement forms.

### T-012 — Correct functional mode; partial small-print error

**Selection:** Transport-mode boundary case

**Visible record (provisional):** 北京地下铁道换乘车票, with lines 1/2 transfer use, a 五元 reimbursement value, serial 039457 and a train/station illustration.

**Machine OCR:** 北京地下铁道换乘车票 / 请日觉遵可地铁现定 / 定擎车票本绞 / 当日换素有效 / A.358 / 039457 / 伍元 报销凭证 / 1号线、2号线 / 萊车专用

**Preserved:** The main ticket type, Beijing, transfer function, value and serial number are retained.

**Altered:** Several small-print instruction characters are incorrect.

**Omitted:** The train/station illustration, stains and the distinction between main ticket and blue 副券 field are not fully described.

**Reconstructed:** The keyword protocol correctly proposes transport, while its visual cluster is based on pale layout rather than mobility function.

**Next action:** Keep functional keyword classification separate from visual similarity.

### T-008 — Good object identification; reading sequence flattened

**Selection:** Admission-ticket boundary case

**Visible record (provisional):** 文化宫电影院入场券, single-number format, 25排17座, number 311, 乙3, with 当场有效／残票作废 and 副券.

**Machine OCR:** 文化宫电影院 / 单号 / 25拂17座 / 311 / 入场券 / 乙 / 3 / 当场有效残票作废 / 副券

**Preserved:** The cinema, admission function, number, validity instruction and stub are mostly retained.

**Altered:** 排 is misread inside the seat reference and one validity character is altered.

**Omitted:** The narrow vertical format, red/black hierarchy and torn-paper condition are not semantically recorded.

**Reconstructed:** The admission classification is useful, but the OCR line sequence does not reproduce how the ticket guides a reader from venue to seat to validity.

**Next action:** Represent venue, seat, serial and validity as separate fields after manual confirmation.

### T-047 — Strong positive control

**Selection:** Commodity/ration boundary case

**Visible record (provisional):** 巢湖市定点油票, 贰佰伍拾克（半市斤）, dated 一九九〇, with a cooking-oil container illustration.

**Machine OCR:** 250 / 巢湖市定点油票 / 贰佰伍拾克 / （半市斤）一九九〇 / 250

**Preserved:** Issuer, object type, both quantity systems and Chinese-numeral year are accurately retained and normalised.

**Altered:** No major alteration is evident in the core reading.

**Omitted:** The illustration and decorative security pattern are not represented.

**Reconstructed:** Keyword classification proposes commodity/ration, but does not distinguish allocation rule, commodity type and redemption context.

**Next action:** Use as a reference record for testing unit and date extraction across lower-quality scans.

### T-094 — Accurate but materially thin reading

**Selection:** Meat-ticket boundary case

**Visible record (provisional):** 郫县猪肉票, 贰市斤, dated 1979, with a green landscape/agricultural illustration and a red stamp.

**Machine OCR:** 郫县猪肉票 / 贰市斤

**Preserved:** Object type and denomination are accurately retained.

**Altered:** No major alteration in the short OCR string.

**Omitted:** The visible year, stamp, illustration and material condition are absent.

**Reconstructed:** A short accurate phrase may look complete while most of the object's temporal and material evidence remains unread.

**Next action:** Add date, stamp and condition as independently reviewed evidence fields.

### T-002 — Ontology omission rather than OCR failure

**Selection:** Commodity/allocation boundary case

**Visible record (provisional):** 江苏省结婚补助棉胎专用券, 高邮, 1983, with a large central double-happiness character and an official stamp.

**Machine OCR:** 江苏省结婚补助棉胎 / 券 / 江惹省 / 絮椲票 / 臺用華 / 高邮 / 1983

**Preserved:** The main phrase, place and year are largely retained.

**Altered:** Secondary repeated text is garbled into 江惹省／絮椲票／臺用華.

**Omitted:** The central double-happiness symbol, stamp and the social condition of marriage-linked eligibility are not captured by the current keyword protocol.

**Reconstructed:** Because the rules do not include 棉胎 or marriage subsidy, a relatively accurate OCR record receives no candidate mode.

**Next action:** Do not merely add a new keyword; first decide whether eligibility occasion should be its own classification dimension.
