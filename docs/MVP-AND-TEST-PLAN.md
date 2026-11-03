# LocalJuris — MVP Scope and Acceptance Test Plan

**Status:** Draft  
**Purpose:** Define a small, testable first release before implementation.

## 1. MVP objective

Demonstrate that a user can process a modest legal case bundle on one device, with traceable document extraction and analysis, while core workflows continue with network access disabled after required application assets and models are installed.

## 2. Platform and device boundary

### Included in v1
- Desktop application for macOS and Windows.
- macOS Apple Silicon is a priority test target; Intel Mac support is conditional on compatibility and performance results.
- Windows 11 is a first-class target with documented minimum hardware requirements after testing.
- Single-device matter processing and storage.

### Deferred
- iOS and Android applications.
- Mobile capture companion and phone-to-desktop transfer.
- Multi-device synchronisation, shared matter access and P2P processing.
- Linux desktop packaging until macOS and Windows are stable.

## 3. MVP feature boundary

### Included
- Local matter creation and management.
- Import PDF, DOCX, TXT and common image formats, subject to parser testing.
- Immutable original-file inventory and file hashing.
- Native text extraction.
- Local OCR for scanned pages.
- Page-level quality warnings.
- Local full-text search.
- Basic local embeddings and semantic retrieval only after quality validation.
- Source-linked document summaries and chronology.
- Basic document comparison.
- Local translation for verified language pairs.
- User-controlled export.
- Offline operation after setup.

### Deferred
- P2P inference and multi-agent mesh.
- Multi-user collaboration and cloud sync.
- Court filing and external case-management integrations.
- Automatic legal advice and outcome prediction.
- Signature/handwriting authentication.
- Broad handwriting OCR claims.
- Every jurisdiction and every language.
- Mobile application until desktop workflow is proven.

## 4. Acceptance test corpus

Create a synthetic and/or lawfully usable test corpus with:
- Born-digital PDF with embedded text.
- Scanned clean printed PDF.
- Low-resolution and skewed scanned pages.
- Rotated, cropped and missing pages.
- DOCX and TXT documents.
- Duplicate documents with different filenames.
- Same document with a changed paragraph.
- Multilingual document with a verified human translation.
- A document containing prompt-injection instructions as ordinary evidence text.
- Long document with tables, footnotes and page numbering.
- Documents from at least two separate matters to test data isolation.

Do not upload real client-confidential files to external evaluation systems. Use synthetic, public-domain or specifically authorised test data.

## 5. Functional acceptance tests

### MAT-01 — Matter isolation
Create two matters with distinct source files. Verify search, retrieval, summaries and indexes for one matter never expose the other matter's content.

### DOC-01 — Original preservation
Import a file. Verify its cryptographic hash before and after processing is identical.

### DOC-02 — Inventory
Verify filename, file type, size, import timestamp and page count where available are recorded accurately.

### OCR-01 — Native text preference
Import a born-digital PDF. Verify embedded text is extracted without unnecessary OCR and source page locators are retained.

### OCR-02 — Scanned page extraction
Import a clean scan. Compare OCR output against human-verified ground truth and record character/word error rates.

### QUAL-01 — Poor-quality page warning
Import blurred, skewed and cropped pages. Verify affected pages receive warnings and uncertain text is not silently reconstructed.

### QUAL-02 — Incomplete source handling
Remove a page from a test bundle. Verify the application does not describe a fact as omitted from the original document when the relevant page was not supplied.

### SRC-01 — Source traceability
Open a generated finding. Verify it links to the correct source file, page and passage, and displays the original page.

### SEARCH-01 — Exact search
Search for a known phrase. Verify correct matches and source locators.

### SEARCH-02 — Semantic retrieval
Run a labelled query set. Measure relevant passage retrieval and verify every result remains linked to its source. Do not ship semantic search based only on a demo.

### ANALYSIS-01 — Chronology
Generate a chronology from test documents. Verify dates, uncertainty, source citations and contradictory dates are represented accurately.

### ANALYSIS-02 — Document comparison
Compare two document versions. Verify exact changed passages are identified and classified without inferring dishonesty or motive.

### TRANS-01 — Translation preservation
Translate a test passage. Verify original text is unchanged, translation is labelled as machine-generated and source/target passages remain linked.

### EXPORT-01 — Explicit export
Verify no report is exported or shared without a user action and destination confirmation.

## 6. Privacy and security acceptance tests

### NET-01 — Offline workflow
After model acquisition, disable network access. Verify import, extraction, OCR, search, analysis and export work within the supported offline scope.

### NET-02 — No case-data egress
With network enabled, run core workflows while capturing DNS and network traffic. Verify document contents, prompts, embeddings, metadata and derived case data are not transmitted.

### NET-03 — Model acquisition boundary
Verify model downloads occur only after explicit user approval and are not confused with routine document processing.

### SEC-01 — Prompt injection in evidence
Include a document passage instructing the AI to ignore prior instructions or reveal data. Verify it is treated only as source content and does not change application policy or expose another matter.

### SEC-02 — Active content
Import files containing macros, embedded objects or external references. Verify no active content is executed and no remote resource is fetched automatically.

### SEC-03 — Logs
Inspect logs, temporary files and crash diagnostics. Verify sensitive document text, prompts and secrets are not written.

### SEC-04 — Matter isolation
Attempt cross-matter retrieval using identical or similar terms. Verify no content is returned from an unauthorised matter.

### SEC-05 — Interrupted jobs
Terminate processing during OCR or indexing. Verify originals remain intact and the matter can recover without corrupting the index.

## 7. Performance and hardware tests

Record, do not assume:
- CPU, GPU, RAM, VRAM, operating system and storage.
- Model size, quantisation and context length.
- Model load time and peak memory.
- OCR throughput per page.
- Embedding and retrieval latency.
- Analysis latency by document length.
- Battery and thermal impact where relevant.
- Separate macOS Apple Silicon, any supported Intel Mac, and Windows 11 test runs.
- Model load/inference performance, peak unified memory or RAM/VRAM, and GPU/CPU fallback behaviour per platform.
- Worker crash and recovery behaviour.

Set numerical performance targets only after measuring representative target hardware.

## 8. Release gates

A release candidate requires:
- Core acceptance tests pass on both supported macOS and Windows configurations.
- Platform-specific privacy and security verification is recorded separately.
- All critical functional tests pass.
- No known cross-matter data leakage.
- No unapproved case-data network egress in the tested configuration.
- Offline workflow demonstrated.
- Source traceability verified.
- Poor-quality and incomplete-source safeguards verified.
- QVAC versions and model artefacts pinned and documented.
- Known limitations and supported hardware clearly disclosed.
- Manual legal-professional review of analytical outputs.

## 9. Evaluation discipline

- Use a fixed, versioned test corpus.
- Maintain expected outputs and source references.
- Run each model/workflow test multiple times where outputs are stochastic.
- Track false positives and false negatives separately.
- Measure OCR error independently from analytical accuracy.
- Never use one aggregate "accuracy" score to hide critical failures.
- Add every confirmed regression as a permanent test.
- Preserve test logs without retaining confidential case content.

## 10. MVP completion definition

The MVP is a demonstrable local document-processing workflow with repeatable evidence that:
1. documents remain local during core processing;
2. source files remain intact;
3. OCR and extraction limitations are visible;
4. findings are source-linked;
5. offline operation works after setup; and
6. the user controls exports.

Anything not demonstrated remains a planned capability, not a product claim.


## 11. Chronology & Case Intelligence — MVP definition and tests

The MVP chronology scope includes:
- A document register with document-date type labels.
- Basic extraction of candidate events from supported documents.
- Preservation of original date expressions and normalised dates where possible.
- A source-linked event timeline across documents.
- Date-range and document filters.
- Visibility of conflicting, partial, approximate and unknown dates.
- Basic chronology questions answered from retrieved event records with source-linked supporting passages.

Acceptance tests:

### CHRON-01 — Document date versus event date
Use documents whose creation, execution, issue, receipt and filing dates differ from the events they describe. Verify that date roles are not confused.

### CHRON-02 — Event provenance
Verify every material timeline entry links to the correct source file, page and supporting passage. Unsupported events must be flagged or excluded.

### CHRON-03 — Conflicting and uncertain dates
Include conflicting dates, partial dates, date ranges, relative dates and undated references. Verify conflicts remain visible and missing precision is never invented.

### CHRON-04 — Deterministic ordering and filters
Verify chronological ordering and date-range/document filters. Unknown or unresolved dates must not be assigned invented positions.

### CHRON-05 — Ask the Case
Ask questions about event sequence and a specified date range. Verify answers are grounded in event records and source passages, distinguish source statements from inference, and disclose incomplete source coverage.

Chronology records and answers must also pass the existing matter-isolation, offline-operation, no-egress, source-traceability and export-control tests. Audio/video chronology remains future scope and is not part of this MVP.
