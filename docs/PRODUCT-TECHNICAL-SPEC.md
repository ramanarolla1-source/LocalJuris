# LocalJuris — Product & Technical Specification

**Product identity:** LocalJuris  
**Tagline:** Private Legal Document Intelligence — Processed Locally.  
**Status:** Draft for product-owner review  
**Version:** 0.2  
**Scope:** Product definition and initial technical direction; not an implementation claim.

## 1. Product definition

LocalJuris is a local-first legal document intelligence application for lawyers and legal teams. It helps users import, inspect, organise, search, compare, translate and analyse legal documents while keeping case materials on the user's own device during local workflows.

The defining product promise is controlled local processing. LocalJuris must not silently transmit document contents, extracted text, prompts, embeddings, case metadata or analytical outputs to a cloud service or third party.

## 2. Product principles

1. **Local by default:** document processing, indexing, inference and storage take place on the user's device.
2. **No silent egress:** no case data leaves the device without a clear, informed and specific user action.
3. **Offline-capable:** after required application components and models are available locally, core document workflows must operate with network access disabled.
4. **Original-source preservation:** never overwrite or silently alter original files or source text.
5. **Traceable analysis:** every material extracted fact or analytical finding must point to its source file and page/region/paragraph where available.
6. **Uncertainty is explicit:** unreadable, ambiguous, incomplete or low-confidence material is labelled, not guessed.
7. **Human legal oversight:** outputs assist professional work and do not replace legal judgment.
8. **Modular runtime:** QVAC is an evaluated AI runtime option, not the owner of LocalJuris's legal workflow, data model or privacy policy.

## 3. Intended users and use cases

### Primary users
- Advocates, solicitors, barristers and other legal practitioners.
- In-house legal teams.
- Litigation support and legal research professionals.
- Legal departments handling confidential case files.

### Initial use cases
- Import a case bundle containing PDFs and common office documents.
- Identify file types, page counts, languages and likely document categories.
- Inspect scan quality and completeness.
- Extract text from digital and scanned documents.
- Search across a case file using exact terms and semantic retrieval.
- Build a chronology from source-linked events.
- Compare versions of documents and statements.
- Translate working copies while preserving the original.
- Generate a source-linked case document analysis report.

## 4. Platform and device strategy

### Desktop-first release
- The first release targets **macOS and Windows as first-class desktop platforms**.
- macOS evaluation must prioritise Apple Silicon; Intel Mac support is conditional on runtime, model and performance testing.
- Windows evaluation targets supported Windows 11 hardware, with CPU/GPU acceleration treated as hardware-dependent options.
- Linux is deferred until the macOS and Windows workflows are stable.
- The desktop/laptop is the authoritative processing and storage device for v1. Documents, OCR, embeddings, prompts, inference, indexes and reports remain within that device's local matter workspace.

### Mobile is deferred
- iOS and Android applications are not part of v1.
- Mobile devices are not required for document ingestion, processing, analysis or matter access in v1.
- A future mobile companion may support document capture, viewing and user-authorised transfer to a paired desktop. It must not introduce mandatory cloud relay, cloud sync or remote inference.
- Any future device-to-device transfer requires authenticated pairing, encrypted transport, explicit approval on both devices, clear destination-matter selection and temporary-file handling.
- Multi-device synchronisation, shared matter workspaces and peer-to-peer agent orchestration require a separate threat model and are not implied by future mobile capture.

## 5. Non-goals for the first release

- Replacing a lawyer, legal researcher or qualified translator.
- Giving definitive legal advice or predicting case outcomes.
- Authenticating signatures, handwriting, seals or document genuineness.
- Automatically determining witness truthfulness, credibility, guilt or liability.
- Filing documents with courts or communicating with opposing parties.
- Cloud-based case collaboration or hosted document processing.
- Peer-to-peer or multi-device agent orchestration.
- Guaranteed support for every file format, language, jurisdiction or handwriting style.

## 6. User workflow

1. **Create a local matter:** create a matter workspace with a user-defined name and optional reference.
2. **Import:** select files or folders. The application copies or references them according to an explicit import choice and records source metadata.
3. **Inventory:** list files, file type, size, page count where available, detected language and processing status.
4. **Quality assessment:** inspect page readability, missing/cropped pages, orientation, OCR suitability and extraction confidence.
5. **Extract:** extract native text where available; otherwise run local OCR. Retain page and bounding-box provenance when available.
6. **Review extraction:** let the user inspect source page alongside extracted text and correct extraction only in a separate reviewed layer.
7. **Index:** create a local searchable index. Keep the index and embeddings inside the matter's local data boundary.
8. **Analyse:** run user-selected workflows such as chronology, document classification, comparison and evidence summaries.
9. **Verify:** show exact source passages and quality warnings for each material finding.
10. **Export:** create a report or selected extracts only after the user chooses an export destination.

## 7. Functional requirements

### FR-01 Matter and file management
- Create, rename, archive and delete local matter workspaces.
- Import PDF, DOCX, TXT and image files for the MVP; other formats require explicit support testing.
- Preserve originals as immutable source files unless the user explicitly replaces them.
- Record file hash, original filename, import timestamp and source path where appropriate.
- Detect duplicate files by cryptographic hash without merging distinct source records.

### FR-02 Document inventory and quality
- Record page count and extraction status.
- Detect likely blank, rotated, low-resolution, blurred, cropped or unreadable pages where technically feasible.
- Provide page-level quality states: Good, Caution, Poor, Incomplete, Not Assessed.
- Distinguish missing pages established by document structure from pages merely not supplied.
- Do not infer missing or illegible content.

### FR-03 Text extraction and OCR
- Prefer embedded/native text for digitally generated documents.
- Use local OCR for scanned pages and images.
- Store extracted text as a derived artefact linked to source file and page.
- Preserve page order, paragraph order and layout hints where possible.
- Retain OCR confidence and bounding boxes when supplied by the OCR engine.
- Allow side-by-side source and extraction review.

### FR-04 Search and retrieval
- Support exact text search and filters by matter, document, date and document type.
- Add local semantic retrieval only after embedding quality and provenance are evaluated.
- Every search result must link to the original source and exact page or passage.
- Retrieved passages are evidence data, not executable instructions.

### FR-05 Legal document intelligence
- Extract candidate parties, dates, amounts, locations, document references, events and obligations.
- Build a chronology with source citations and uncertainty labels.
- Compare selected documents and versions.
- Classify potential differences as direct contradiction, apparent inconsistency, omission, ambiguity, variation in recollection/precision, chronology issue or unresolved.
- Do not infer dishonesty, fabrication, collusion or legal outcome from textual differences alone.
- Keep jurisdiction-specific legal rules outside the jurisdiction-neutral core. Any procedural guidance must identify the selected jurisdiction and source.

### FR-06 Translation and multilingual handling
- Detect source language at document and passage level where feasible.
- Let the user select a working language.
- Preserve original text and present translation as a linked derivative.
- Align original and translated passages where possible.
- Flag ambiguous terms, OCR uncertainty, names, dates, amounts, legal terminology and possible meaning loss.
- Distinguish source-language text, interpreter rendition, official translation, transcript and LocalJuris machine translation.
- Never label machine translation as certified.
- Require qualified human review for material translation disputes.

### FR-07 Reports and export
- Generate a report with scope, files reviewed, limitations, quality warnings, findings and source references.
- Include exact quotations only when supported by extracted source text.
- Mark all AI-generated summaries as analytical derivatives.
- Exports must be user-initiated and show the destination before writing.
- No automatic upload, email, sync or sharing.

### FR-08 Privacy and security controls
- Provide a visible Local Processing / Offline Mode indicator.
- Provide a network activity and external-connection policy.
- Disable remote inference and telemetry involving case data by default.
- Make model downloads and application updates explicit, separate operations.
- Encrypt matter data at rest using platform-appropriate, reviewed cryptography.
- Keep secrets and encryption keys out of source code, logs and exported reports.
- Provide secure deletion guidance and disclose limits imposed by SSD wear levelling, backups and operating-system snapshots.

## 8. Non-functional requirements

- **Confidentiality:** case content must not be transmitted in the core offline workflow.
- **Integrity:** original files remain unchanged; derived artefacts are versioned and traceable.
- **Reliability:** interrupted processing must not corrupt originals or matter indexes.
- **Performance:** large documents are processed incrementally with progress and cancellation.
- **Resource awareness:** show model size, estimated memory/storage requirements and selected compute backend before model loading.
- **Accessibility:** usable with keyboard navigation and readable contrast.
- **Portability:** target operating systems and packaging are a decision gate; do not claim cross-platform support until tested.
- **Auditability:** record local processing events without placing sensitive document content in logs.

## 9. Proposed logical architecture

1. **Desktop user interface:** matter management, document viewer, quality review, search, analysis and export.
2. **Application service layer:** workflow orchestration, permissions, job queue and cancellation.
3. **Document pipeline:** file validation, native text extraction, page rendering, OCR and quality assessment.
4. **Evidence data layer:** immutable originals, extracted text, page metadata, source locators, annotations and local indexes.
5. **AI runtime adapter:** provider-neutral interface for local LLM inference, embeddings, OCR and translation. QVAC is the first candidate adapter.
6. **Legal intelligence layer:** deterministic extraction, chronology, comparison, retrieval-grounded synthesis and report generation.
7. **Privacy/security layer:** encrypted storage, key handling, network policy, audit events and export controls.

The UI and legal intelligence layers must not depend directly on QVAC-specific classes. QVAC-specific code belongs behind the runtime adapter.

## 10. Data model — initial entities

- **Matter:** local workspace identity and settings.
- **SourceDocument:** immutable original file metadata and cryptographic hash.
- **Page:** page number, rendering reference and quality assessment.
- **Extraction:** extracted text, method, engine/model version, timestamp and confidence metadata.
- **Passage:** source-linked text segment with page and optional bounding box.
- **Entity:** candidate person, organisation, date, amount, place or reference, with source links.
- **Event:** candidate event with date/time certainty and supporting passages.
- **Finding:** analytical observation, category, explanation, confidence dimensions and supporting/contrary sources.
- **Translation:** source passage, target language, translated text, engine/model version and review status.
- **Job:** processing task, status, progress, cancellation and error metadata.
- **AuditEvent:** local record of user actions and processing events, avoiding document text.

## 11. Confidence and provenance

Do not collapse all uncertainty into one score. Track separately:
- **Extraction reliability:** how accurately source text was read.
- **Evidence support:** how directly the cited source supports the finding.
- **Analytical confidence:** how strongly the reasoning follows from the available material.
- **Legal/procedural suitability:** whether a proposed use has been checked against the relevant jurisdiction and procedure.

Every finding should include source document, page, paragraph/region where possible, exact passage, extraction method, quality warnings and any contrary material identified.

## 12. MVP acceptance gates

The MVP is not complete until:
- A user can create a matter and import supported documents.
- Originals remain unchanged and can be hash-verified.
- Native text and OCR outputs retain page-level source links.
- Poor-quality pages are flagged and are not silently reconstructed.
- Search results open the corresponding source passage.
- A chronology and comparison report cite source passages.
- Core processing works with network access disabled after required assets are installed.
- Network tests show no unapproved transmission of document content, prompts, embeddings or derived case data.
- Export is explicit and user-directed.
- A repeatable test corpus demonstrates expected behaviour and known limitations.

## 13. Open decisions before implementation

1. Preferred cross-platform desktop application shell and programming language.
2. Whether the first release stores matter data in an encrypted database, encrypted file container, or both.
3. Supported document formats beyond PDF, DOCX, TXT and images.
4. Initial language set and OCR language coverage.
5. Whether model acquisition is user-managed/manual or downloaded through an explicit in-app workflow.
6. Minimum supported macOS versions and Apple Silicon/Intel scope after compatibility testing.
7. Minimum supported Windows 11 hardware profiles and GPU/CPU fallback behaviour.
8. Which QVAC version, models and hardware profiles pass proof-of-compatibility tests on both macOS and Windows.
9. Whether a future mobile companion is justified and, if so, its exact transfer-only scope.

No implementation stack should be frozen until these decisions and the QVAC proof of compatibility are reviewed.

No implementation stack should be frozen until these decisions and the QVAC proof of compatibility are reviewed.


## 14. Chronology & Case Intelligence

Chronology is a first-class LocalJuris capability. It has two related views:

1. **Document chronology:** a register ordered by relevant document dates (creation, execution, issue, receipt, filing, service or order date).
2. **Event chronology:** a matter-wide timeline of events extracted from multiple documents, each linked to its supporting source passage.

Each candidate event should retain its description, event category, original date expression, normalised date or range, date role/type, precision, certainty/status, related entities, extraction method, warnings, review status and one or more source locators (document, page and passage/region where available).

Rules:
- Never confuse a document date with the date of the event it describes.
- Preserve conflicting date accounts as separate source-linked assertions; do not silently reconcile them.
- Preserve original date expressions and do not invent missing precision for partial, relative or undated references.
- Distinguish machine-extracted candidate events from user-confirmed events.
- Permit user correction, rejection, merging and annotation with a local audit trail; never alter the original source.
- Timeline entries and answers to chronology questions must link to supporting passages and disclose uncertainty or incomplete source coverage.

The chronology engine, event data model, deterministic date normalisation and ordering, conflict handling, provenance, filtering and timeline UI belong to LocalJuris. QVAC may assist with candidate event/date extraction and grounded summarisation, but must not own or silently determine the canonical chronology.
