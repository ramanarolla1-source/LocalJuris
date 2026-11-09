# LocalJuris — Individual Mode MVP and Acceptance Test Plan

**Status:** Approved scope; implementation gated by feasibility tests  
**Version:** 1.2  
**Target:** Browser application on Chrome and Edge; local processing and storage  
**Excluded:** Corporate Mode, QVAC, built-in OCR, translation, cloud processing and external AI/OCR/translation APIs.

## 1. MVP objective

Demonstrate a reliable browser-based workflow for an individual advocate to organise and understand a legal matter locally, review extracted information, identify possible discrepancies and missing material, and ask source-grounded questions. The advocate remains the decision-maker.

## 2. Fixed workflow

1. Create the matter and establish its context.
2. Import documents and assess readability, language and processing suitability.
3. Classify and organise all records in the unified Document Registry, including document dates, date types, parties, subjects and remarks.
4. Extract source-linked information and construct chronology, distinguishing document dates, event dates and import dates.
5. Identify possible discrepancies, missing documents, insufficient evidence and clarification questions.
6. Conduct Human Verification. The advocate confirms, corrects, rejects or defers candidate information and enters written instructions, explanations and clarifications. Each entry becomes a dated and attributed advocate-provided record in the same matter's Document Registry.
7. Update the Matter Fact Ledger, chronology, issue/evidence links and unresolved findings without overwriting original sources or history.
8. Ask Case Intelligence questions grounded in the current processed Document Registry.

## 3. Scope

### Included
- Individual Mode, single advocate and single device.
- Chrome and Edge browser application.
- Local matter creation and storage.
- PDF, DOCX and TXT, subject to validation.
- Native/selectable text extraction.
- Original preservation, hashing and version linkage.
- Unified Document Registry for uploaded source documents and advocate-provided written records, with clear source attribution.
- Document metadata: document date and date type, category, parties/persons, subject, processing status and remarks.
- Document inventory, quality status and source-linked search.
- User-led replacement of unsuitable documents.
- Advocate usability confirmation for uncertain converted documents.
- Candidate important-point extraction and advocate review.
- Text-only advocate instructions, explanations, corrections and clarifications entered during Human Verification and saved as registry records; no voice/audio capture or speech-to-text.
- Matter Fact Ledger linking documentary assertions, advocate-provided information, engine findings and professional determinations.
- Confirm/correct/reject/further-review actions with audit history.
- Document organisation, chronological sorting, engine and advocate remarks, issue/evidence mapping and neutral discrepancy highlighting.
- Incremental registry/index refresh when a document or advocate-provided record is added or changed.
- Missing-document reconciliation.
- Source-grounded Case Intelligence.
- Backup, restore and explicit export.
- Incremental processing.

### Excluded
- Corporate Mode and collaboration.
- QVAC or other specific runtime integration.
- Built-in OCR and scanned-document conversion. Image-only scanned files must be converted by the user into a searchable PDF or editable Word document using an appropriate tool.
- External AI, OCR, translation or document-processing APIs.
- Cloud storage or server-side case processing.
- Mandatory desktop app/runtime or local model installation.
- Court filing, legal outcome prediction and autonomous legal advice.

## 4. Feasibility test sequence

Use synthetic or public-domain documents. Do not send client-confidential material to external evaluation services.

### FEAS-01 — Browser-native extraction
- Start with a 5–10 page selectable-text PDF and a small DOCX.
- Verify extraction completeness, reading order, page references and handling of tables/footnotes.
- Increase document length only after successful repeat runs: 20–30, 50–75, 100, 150, 200 and 300 pages.
- Record processing time, memory, responsiveness, errors and page-reference accuracy.

### FEAS-02 — Local storage reliability
- Save a small matter and its source files.
- Close and reopen the browser.
- Verify documents, extracted text, review states and source links persist.
- Test backup, restore, quota warning, interrupted save and browser restart.
- Test app update without loss of matter data.
- Determine whether IndexedDB and OPFS are reliable in target browsers and tested environment.

### FEAS-03 — English-only input validation

- Verify that digitally readable English PDF, DOCX and TXT files can be ingested and processed within declared limits.
- Verify that image-only scans are identified as not text-processable and the user is asked to provide a searchable PDF or editable Word document.
- Verify that non-English documents are not silently analysed; explain that the user must provide an English translation.
- Verify user-provided English translations can be labelled distinctly from original English documents.
- Verify that source-language originals can be retained as reference attachments without being represented as substantively processed.
- Do not claim LocalJuris performed or verified external OCR or translation.

### FEAS-04 — Human verification and registry workflow
- Extract candidate names, dates, amounts and factual statements.
- Display exact source passage and page.
- Verify confirm, correct, reject and further-review actions.
- Verify candidate and advocate decision/correction history are preserved.
- During review, allow the advocate to enter written instructions, explanations, clarifications and additional information as text.
- Verify each submission is saved as a distinct advocate-provided record in the same matter's Document Registry, with original text, author, timestamp, record type and links to related findings/documents.
- Verify no audio recording, audio-file storage or speech-to-text dependency is introduced.
- Verify the engine's structured interpretation never replaces the original advocate-entered text.
- Verify unreviewed candidates are not silently treated as confirmed.
- Verify a new advocate-provided record triggers relevant incremental index and finding refresh.

### FEAS-05 — Case Intelligence feasibility
- Start with deterministic retrieval over the current processed Document Registry, advocate-confirmed points, advocate-provided records and source passages.
- Test exact questions and questions with insufficient evidence.
- Verify answers distinguish documentary evidence, advocate-provided information, engine findings, inference and professional determination.
- Verify relevant advocate instructions and remarks are retrieved when material, attributed to the advocate and not represented as documentary proof.
- Verify new records are reflected in subsequent answers and stale summaries are not used.
- A local generative model is optional and must not be assumed. Only evaluate it if a browser-compatible local option can be demonstrated without external APIs or mandatory model installation.
- Never fabricate a response when sources do not support it.

### FEAS-05 — Case Intelligence feasibility
- Start with deterministic retrieval over advocate-confirmed points and source passages.
- Test exact questions and questions with insufficient evidence.
- A local generative model is optional and must not be assumed. Only evaluate it if a browser-compatible local option can be demonstrated without external APIs or mandatory model installation.
- Never fabricate a response when sources do not support it.

## 5. Progressive document-size test ladder

| Stage | Document size | Gate |
|---|---:|---|
| 1 | 5–10 pages | Baseline extraction and persistence |
| 2 | 20–30 pages | Repeatability and responsiveness |
| 3 | 50–75 pages | Memory and source-reference stability |
| 4 | 100 pages | Combined workflow feasibility |
| 5 | 150 pages | Scale only if prior stage passes |
| 6 | 200 pages | Scale only if prior stage passes |
| 7 | 300 pages | Exploratory upper-bound test |

Do not start with 300-page documents. Stop increasing size when reliability, memory, responsiveness or source accuracy becomes unacceptable.

Record two limits:
- **Reliable processing limit:** largest size repeatedly processed correctly.
- **Practical processing limit:** largest size processed within acceptable time and resource use.

Test extraction and persistence independently before combined workflows.

## 6. Document quality and substitution tests

### QUAL-01 — Usable native text
Import a selectable-text PDF and DOCX. Verify usable content and page/passage locators.

### QUAL-02 — Searchable scanned PDF
Use a user-prepared searchable PDF containing an existing text layer. Verify LocalJuris extracts the available English text and preserves page references. LocalJuris does not create OCR text or assess the accuracy of an external OCR conversion in this MVP.

### QUAL-03 — Image-only scan
Verify the application explains that the document is not text-processable and asks for a searchable PDF or editable Word document. Do not silently OCR or pretend it was read.

### QUAL-04 — Poor-quality converted file
Verify the advocate can replace it, provide another format or exclude it. Preserve original and replacement as separate linked records.

### QUAL-05 — User confirmation
If a converted file remains uncertain, verify it is marked Pending User Verification and asks the advocate to read and confirm usability. Confirmation must not be described as independent proof of conversion accuracy.

### QUAL-06 — Partially readable document
Verify usable portions may be processed only if safely supported; affected pages and limitations must be explicit. Never imply full-document review.

## 7. Human-in-the-Loop acceptance tests

### HITL-01 — Candidate point provenance
Every candidate important point displays its exact source passage and page/document reference where available.

### HITL-02 — Advocate decisions
Verify confirm, correct, reject, further review and add-missing-point actions.

### HITL-03 — No silent promotion
Unreviewed candidates must not enter the advocate-confirmed information layer.

### HITL-04 — Correction history
Preserve original candidate, advocate correction, decision and timestamp. Do not overwrite the original extraction or source.

### HITL-05 — Meaning of confirmation
UI and reports must explain that confirmation means the point accurately represents the cited source as reviewed; it does not independently prove the source statement is true.

### HITL-06 — Neutral language
Possible differences must be phrased as requests to review, verify or clarify. The system must not accuse or assign blame.

### HITL-07 — Candidate omissions
Allow the advocate to add important points not surfaced by the engine. Confirming displayed points must not imply that extraction is exhaustive.

## 8. Core functional tests

### MAT-01 — Matter isolation
Create two matters. Verify documents, search, retrieval and Case Intelligence never mix matter data.

### DOC-01 — Original integrity
Hash each source before and after processing. Verify it is unchanged.

### DOC-02 — Duplicate handling
Import identical content under different filenames. Detect duplicate hash but retain distinct source records and user context.

### DOC-03 — Replacement linkage
Replace an unsuitable document. Verify original and replacement remain separately identifiable and linked.

### SEARCH-01 — Exact search
Search a known phrase and verify correct result, source document and page/passage.

### CHRON-01 — Document date versus event date
Verify creation, execution, issue, receipt, filing and event dates are distinguished.

### CHRON-02 — Conflicting/uncertain dates
Preserve different dates, partial dates, ranges and relative expressions without inventing precision or silently reconciling.

### CHRON-03 — Event provenance
Every material event links to source passage and review status.

### REG-01 — Unified registry
Verify uploaded documents and advocate-provided written records appear in the same matter Document Registry with visibly distinct record types and provenance.

### REG-02 — Document metadata and remarks
Verify document date, date type, import date, category, parties, subject, processing status, engine remarks and advocate remarks are stored separately and displayed accurately.

### REG-03 — Chronological sorting
Verify documents/events can be sorted chronologically without confusing document date, event date and upload/import date. Missing, uncertain, partial and conflicting dates must remain explicitly qualified.

### REG-04 — Advocate record history
Verify advocate instructions preserve exact original text, author, timestamp, record type and links. Later clarifications append a new record and do not overwrite earlier instructions.

### REG-05 — Incremental registry refresh
Add a document or advocate record after initial processing. Verify the new record is processed/indexed and related chronology, findings and retrieval results are refreshed without unnecessary reprocessing of unchanged files.

### COMP-01 — Document comparison
Identify exact differences between selected documents. Describe them neutrally; do not infer motive or dishonesty.

### EVID-01 — Issue/evidence mapping
Map advocate-confirmed points and relevant source passages to issues, including contrary material and unresolved gaps.

### MISS-01 — Missing-document reconciliation
Identify documents referenced but not present in the uploaded matter. Phrase as "not found in the current matter file"; do not assert non-existence. New uploads must update the status.

### CI-01 — Grounded answer
Ask a question supported by confirmed matter information. Verify answer cites source and distinguishes source statement from inference.

### CI-02 — Insufficient evidence
Ask a question unsupported by the matter file. Verify the system says the available sources do not establish the answer.

### CI-03 — Conflicting sources
Ask about a conflict. Verify both versions and their sources are shown; no silent choice of one version.

### CI-04 — Candidate separation
Verify unreviewed suggestions remain labelled and are not presented as advocate-confirmed facts.

### CI-05 — Advocate instruction awareness
Ask a question relevant to an advocate-provided record. Verify the answer attributes the information to the advocate, distinguishes it from documentary support and cites the record identity/date.

### CI-06 — Current registry state
Add a new document or advocate instruction after an earlier answer. Verify subsequent Case Intelligence answers use the updated registry and reflect relevant new evidence or unresolved conflicts.

### CI-07 — Chronology and remarks
Ask for the sequence of events or significance of a document. Verify the answer uses verified document/event dates, relevant remarks and source references, and flags uncertain or conflicting dates.

### EXPORT-01 — Explicit export
Verify export requires user action and destination confirmation.

## 9. Privacy, security and recovery tests

### PRIV-01 — No case-data egress
Inspect network activity while processing. Verify documents, extracted text, prompts, indexes, embeddings, metadata and analytical outputs are not transmitted.

### PRIV-02 — Application hosting boundary
Verify application hosting serves app assets only and does not receive case files or derived matter data.

### PRIV-03 — External service absence
Verify no external AI, OCR or translation API is called.

### SEC-01 — File validation
Validate actual content/signature, handle malformed files and enforce size/resource limits.

### SEC-02 — Active content
Verify macros, scripts, embedded active content and remote resources are not executed or fetched.

### SEC-03 — Untrusted document instructions
Treat document text as evidence data, not application instructions.

### SEC-04 — Logs
Verify sensitive document content, prompts and secrets are not written to logs or diagnostics.

### SEC-05 — Interrupted processing
Terminate a job or close the browser. Verify original files remain intact and processing can recover without corrupting matter data.

### SEC-06 — Storage quota/eviction
Simulate low storage/quota conditions where possible. Verify clear warnings and safe failure; never claim a save succeeded if it did not.

### SEC-07 — Backup and restore
Create a backup, restore into a clean browser profile/device test environment and verify file hashes, source links, review decisions and matter integrity.

## 10. Hardware and environment record

Initial test environment:
- HP ProBook 640 G2
- Intel Core i5-6300U
- 8 GB RAM
- Windows 10 Pro
- SSD
- Chrome and Edge versions recorded for each run

Record CPU, RAM, browser version, OS, storage, document size, processing duration, peak memory where measurable, responsiveness, storage use, failures and recovery results.

This is a measurement environment, not a promise of performance. Do not require a hardware upgrade before the feasibility results are known.

## 11. Release gates

Do not publish Individual Mode as complete until:
- local processing and storage tests pass on declared browser versions;
- originals are preserved and verifiable;
- quality/replacement and user-verification workflows pass;
- Human-in-the-Loop decisions and provenance pass;
- no unreviewed candidate is silently promoted;
- neutral discrepancy highlighting works;
- the unified Document Registry, document metadata, remarks, chronology and advocate-provided records pass acceptance tests;
- Case Intelligence uses the current processed registry and distinguishes documentary evidence from advocate-provided information;
- chronology, evidence mapping and Case Intelligence pass source-grounding tests;
- backup and restore are repeatable;
- incremental processing and recovery work;
- no unapproved case-data egress is observed;
- known browser, language and document-size limits are disclosed.

## 12. Evaluation discipline

- Use a fixed, versioned synthetic/public-domain corpus.
- Maintain expected outputs and source locators.
- Measure extraction, retrieval and analysis separately.
- Track false positives and false negatives separately.
- Preserve regression tests.
- Record limitations rather than hiding them behind one aggregate accuracy score.
- Do not claim a feature is complete until its acceptance tests pass.
