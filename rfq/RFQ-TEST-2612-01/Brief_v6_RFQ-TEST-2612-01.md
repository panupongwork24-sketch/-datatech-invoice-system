# Brief v6: RFQ-TEST-2612-01 · Vision QC deck

**Source files:** `RFQ-TEST-2612-01 · Vision QC · v5 · TEST ONLY` (Slides) and `Quotation TEST · ยอดตรง BOQ v5.pdf`
**Goal:** Rebuild v5 into the format of a real customer deck. Use SATO_Ford_Wired_PickToLight_Proposal.pptx and FORVIA_Proposal_Isometric_Redesigned.pptx in Drive as the style reference.
**Owners:** Claude writes this storyline → Codex builds the deck → ChatGPT makes the illustrations → Claude reviews.

---

## 1. Rules for the whole deck

| Topic | Rule |
|---|---|
| Language | All slide text in **English**. No Thai anywhere on a slide. |
| Order | Problem → Concept → Flow → Equipment → Scope → Price → Next steps (10 slides, see section 3) |
| Layout | One headline per slide, written as a summary sentence. Max 3–4 bullets. The diagram or table is the main area of the slide. |
| Kicker | Format `0X • SECTION` (for example `01 • BRIEF`, `02 • SOLUTION`) |
| Footer | `SATO AUTO-ID (Thailand) • RFQ-TEST-2612-01 • Confidential` plus the page number |
| TEST marker | Show "TEST ONLY" in one place only: a small tag at the top right of the cover. Remove it from every other slide. |
| Equipment | **Do not name brands or models.** Give each device's role only (Camera / Lighting / Fixture / IPC / I/O / Status light). |
| Partner | Write "SATO partner" only. Do not use the partner company name. |
| Branding | SATO Auto-ID (Thailand) only. No Datatech anywhere. |
| Font sizes | Headline ≥ 28pt, body ≥ 14pt, table ≥ 12pt |
| Text boxes | **Must not overlap.** v5 had overlapping boxes on every slide: the bullet box ended at Y=5.0M EMU while the data box started at 4.29M EMU. |

## 2. Illustrations (ChatGPT)

- ChatGPT makes illustrations that show how the system really works. One image per slide, only on slides 1, 3, 4 and 5.
- Every label in an image must be **English** and must match the equipment names in section 3 exactly.
- If ChatGPT gets a label wrong, Codex covers it with a native text box rather than regenerating the image repeatedly.
- Add a small note at the bottom of each image slide: "Concept illustration – final design after site survey".

---

## 3. Storyline, slide by slide

### Slide 1 · Cover
- Title: **Carton Label & QR Inspection Station**
- Sub: Proposal by SATO Auto-ID (Thailand) · 1 inspection station · Phase 1 stand-alone
- Prepared for: Demo Parts (fictional)
- Image: an inspection station at the end of a packing line (operator, camera above, status light)
- TEST ONLY tag: small, top right

### Slide 2 · 01 • BRIEF
- Headline: **Every carton must carry a readable, unique QR label before shipment**
- Bullets (max 4):
  - Manual load, one inspection per Start press
  - Missing label or unreadable QR = NG
  - Duplicate serial is flagged and can never pass as OK twice
  - Every inspection is logged to a local CSV file
- Box at the bottom: "To confirm: cycle time, sample cartons, QR data format, log retention, target date"

### Slide 3 · 02 • SOLUTION
- Headline: **One stand-alone station: inspect, decide, record**
- Three columns: **Inspect** (camera + lighting + fixture) / **Decide** (local QC software) / **Record** (DB + CSV + USB export)
- Image: overview of the station

### Slide 4 · 02.1 • SYSTEM ARCHITECTURE
- Headline: **Six components, no network or PLC connection in Phase 1**
- Diagram: Fixture & stopper → Camera + Lighting → IPC (QC software, local DB) ↔ I/O box → Start button / OK-NG-ERROR light / Buzzer; IPC → Monitor; IPC → USB export
- One-line role for each box. No models.
- Note at the bottom: "Camera, lens and lighting selected after feasibility test with sample cartons"

### Slide 5 · 03 • WORKFLOW (swimlane)
- Headline: **The result is saved before it is shown**
- 4 lanes: **Operator / Vision / QC Software / Status Light**
- Steps:
  1. Operator: select carton type → place carton at the stopper → press Start
  2. Vision: capture image + decode QR
  3. QC Software: decide in this order **NO_LABEL → NO_READ → DUPLICATE → OK** → write to DB and CSV
  4. Status Light: show OK / NG / ERROR **only after the write succeeds**
  5. Operator: move the carton to the area that matches the result
- Small footnote: "Start pressed while locked is logged as an event"

### Slide 6 · 03.1 • RESULT HANDLING (table)
| Result | Light | Operator action | System |
|---|---|---|---|
| OK | Green | Move to shipping area | Record serial + time |
| NG (no label / no read) | Red | Move to NG area, press ACK | Record reason |
| DUPLICATE | Red + buzzer | Quarantine, call supervisor | Show first-OK serial and time; never delete |
| ERROR (camera timeout / write fail) | Amber | Call maintenance | Block OK, lock Start |

- Footnote: "MULTI_QR / BAD_FORMAT proposed as extra NG reasons – to confirm"

### Slide 7 · 04 • SCOPE & RESPONSIBILITY
**Table A: who does what (3 columns)**
| Item | SATO | SATO partner | Customer |
|---|---|---|---|
| Vision kit, IPC, QC software | ● | | |
| Fixture, light cover, I/O wiring | | ● | |
| Project management, FAT/SAT, training | ● | | |
| 220 VAC power to the station, table/frame | | | ● |
| Sample cartons and labels, QR data format | | | ● |

**Table B: Phase 1 / Phase 2**
| | Phase 1: Stand-alone (this proposal) | Phase 2: Integration (optional, separate quote) |
|---|---|---|
| Network | None | Connect to customer network / MES |
| PLC / conveyor | None | Signal exchange with line PLC |
| Reject | Manual by operator | Automatic reject |
| Printing | None | Label reprint with SATO printer |

### Slide 8 · 05 • PERFORMANCE TARGETS & ACCEPTANCE
- Headline: **Targets are proven at FAT with the customer's own cartons**
| Metric | Target | Condition | Proven by |
|---|---|---|---|
| False OK | 0 | Every test case | FAT 32-case dry run |
| Read rate (good labels) | ≥ 99.x% (TBC) | Sample labels as supplied | FAT N cartons (TBC) |
| Cycle time | TBC | Per Start press | FAT stopwatch |
- Dry run: 20 good + 5 no label + 5 no read + 2 duplicate = **32 cases**
- Footnote: "Targets confirmed after feasibility test. Not yet tested."

### Slide 9 · 06 • BUDGETARY ESTIMATE (excl. VAT)
| Category | THB |
|---|---|
| Hardware: vision kit, fixture & lighting, IPC & I/O | 108,000 |
| Software: local QC software | 45,000 |
| Services: installation, FAT/SAT and training | 15,000 |
| **Total estimate (excl. VAT)** | **≈ 168,000** |
- Options O1–O8 quoted separately: UPS, carton presence sensor, 2nd disk, Z-axis camera stand, auto-focus lens, supervisor function + audit log, image archive, 2nd camera
- Footnote: "Budgetary estimate only. Final price and lead time after supplier confirmation. No contractual commitment."
- **No VAT line and no line-by-line prices** on this slide. Those belong in the quotation only.

### Slide 10 · 07 • NEXT STEPS & INFORMATION NEEDED
- Left column, Next steps: confirm the Phase 1 scope → feasibility test with sample cartons → select camera/lens/lighting → confirm supplier price + lead time → issue the final quotation
- Right column, Needed from customer: sample cartons/labels of every type, QR data format, cycle time, log retention, installation location + 220 VAC, target date

---

## 4. Corrections from the v5 review (must be done)

1. **Item 5 name:** use "Installation, FAT/SAT and training" in **both** the deck and the quotation PDF (the v5 PDF dropped FAT/SAT).
2. **Item names:** use the same names in the deck and the quotation. The PDF must use: Vision kit / Fixture & lighting / IPC & I/O / Local QC software / Installation, FAT/SAT and training.
3. **TBC list:** use the same 5 items everywhere (cycle time, sample cartons, QR data format, log retention, target date).
4. **Brand/model:** none in the deck. In the quotation, write "budgetary – model after feasibility".
5. **Slide 4 sentence in v5** ("กด Start ขณะล็อกบันทึกเป็น event"): use "Start pressed while locked is logged as an event" instead.

## 5. Checks before handing back (Codex runs them itself)

- [ ] Total 62,000 + 18,000 + 28,000 + 45,000 + 15,000 = 168,000. Hardware group 108,000.
- [ ] Dry run 20 + 5 + 5 + 2 = 32
- [ ] No Thai characters on any slide (regex `[฀-๿]` = 0)
- [ ] No "Datatech", no brand/model names, no partner name
- [ ] Text-box bounding boxes do not overlap on any slide (compute it, don't just look)
- [ ] Export PNG thumbnails of every slide for Claude to review
