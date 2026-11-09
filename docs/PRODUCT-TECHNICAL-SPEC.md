# LocalJuris — Product & Technical Specification

**Status:** Approved product direction; technical feasibility gates remain open  
**Version:** 1.2  
**Scope:** Individual Mode, browser-based application  
**Target environment:** Chrome and Edge on Windows; initial performance testing on the owner's HP ProBook 640 G2 (Intel i5-6300U, 8 GB RAM, Windows 10 Pro, SSD)  
**Important:** This document describes intended behaviour. Capabilities are not implementation claims until demonstrated by tests.

## 1. Product definition

LocalJuris is a private legal document organisation and intelligence application for an individual advocate. It helps the advocate understand a case file by organising documents, extracting and reviewing information, constructing chronology, identifying possible discrepancies and missing material, mapping evidence to issues, and asking questions grounded in the matter record.

**Product promise:** LocalJuris helps advocates understand their case files, verify the information contained in them, identify matters requiring attention, and prepare cases with greater accuracy and confidence.

LocalJuris is an assistant to the advocate, not a substitute for professional judgment, legal research, client instructions or independent verification.

## 2. Frozen product scope

### Included in Individual Mode MVP
- Single-advocate, single-device use.
- Browser application targeting Chrome and Edge.
- Local document processing and local matter storage.
- PDF, DOCX and TXT ingestion, subject to file validation and parser tests.
- Native/selectable text extraction.
- Page- and passage-linked document inventory and search.
- Document quality assessment and user-led replacement/verification workflow.
- Advocate review and confirmation of extracted important points.
- Document organisation, chronology, issue/evidence mapping, possible discrepancy highlighting and missing-document reconciliation.
- Source-grounded Case Intelligence.
- Local backup, export and restore.
- Incremental processing of newly added or replaced documents.

### Explicitly deferred or excluded
- Corporate Mode, team collaboration, roles, permissions and shared workspaces.
- QVAC and all QVAC integration or runtime planning.
- Built-in OCR and scanned-document conversion.
- Cloud document storage, cloud document processing and external AI, OCR or translation APIs.
- Mandatory desktop shell, desktop runtime or local AI model installation.
- Court filing, external case-management integrations and automatic communication.
- Autonomous legal advice, litigation strategy or outcome prediction.
- Signature, handwriting or document authenticity verification.
- Broad claims of support for every language, file format or jurisdiction.

Corporate Mode may be considered only after Individual Mode is completed and published on Agensi. No Corporate Mode requirements should be built into this phase.

## 3. Product principles

1. **Individual advocate first:** design for one advocate working on one device.
2. **Local processing:** case documents, extracted text, prompts, indexes, findings and matter data remain on the user's device during processing.
3. **No external case-data services:** no document-processing server, cloud document storage or external AI, OCR or translation API in Individual Mode.
4. **Original preservation:** originals are immutable source records. Derived or converted files are separately stored and linked.
5. **Traceability:** every material extracted point or finding links to its source document and page/passage where available.
6. **Human-in-the-loop:** extracted information is a candidate until reviewed. Advocate confirmation governs promotion to the confirmed case-information layer.
7. **Neutral verification:** highlight possible discrepancies, omissions, uncertainty and matters requiring confirmation. Do not accuse, assign blame or declare that a person made a mistake.
8. **No guessing:** ambiguous, unreadable, incomplete or conflicting information is flagged, not silently reconstructed or reconciled.
9. **Incremental work:** adding or replacing one document should not require unnecessary reprocessing of the entire matter.
10. **Measured claims:** browser capacity, storage reliability, language coverage and performance must be demonstrated on tested environments.

## 4. User workflow — fixed sequence

1. **Create the matter:** establish the matter and its basic context.
2. **Import and assess documents:** validate format, language, readability and processing suitability; explain when a searchable text version or user-provided English translation is required.
3. **Classify and organise:** create a complete Document Registry with document metadata, dates, date types, subjects, parties, engine remarks, advocate remarks, processing status and source links.
4. **Extract and construct chronology:** identify candidate facts and events with page/passage provenance. Distinguish dates appearing on documents from dates of events and from import dates.
5. **Identify gaps and discrepancies:** examine the processed matter record for referenced-but-absent documents, insufficient supporting material, inconsistent names, dates, amounts and descriptions, and unresolved questions. Present these as neutral findings, not conclusions.
6. **Human Verification:** the advocate reviews candidate information and findings, adds missed points, and enters written instructions, explanations, corrections and clarifications in text. Each submission becomes a distinct, dated and attributed advocate-provided record in the same matter's Document Registry. No voice recording or audio storage is required.
7. **Update the matter record:** link advocate-provided records to relevant documents, facts, events and findings; update the Matter Fact Ledger, chronology, issue/evidence mapping and discrepancy status while preserving original entries and history.
8. **Case Intelligence:** answer questions from the current, processed Document Registry and linked matter records, distinguishing documentary statements, advocate-provided information, engine findings, inferences, professional determinations and unresolved issues.

The Document Registry is the unified, authoritative matter-information repository. It contains uploaded source documents and advocate-provided written records, but each record retains its provenance and source type. Case Intelligence must use the latest successfully processed registry state. New or changed records trigger incremental processing and targeted refresh of related facts, chronology, findings and indexes; the system need not reprocess every unchanged document for every question.

## 5. Document intake, quality and substitution

### 5.1 Supported source types
The first release focuses on English-language PDF, DOCX and TXT containing usable, digitally readable text. Other types must not be advertised as supported until tested. Image-only files are not processed as text because built-in OCR is deferred. Documents in other languages are not substantively processed; the user must arrange an English translation and submit it with the matter documents.

### 5.2 Quality states
- **Ready for processing:** usable native/selectable text and adequate completeness.
- **Pending user verification:** text is readable but conversion quality, completeness or accuracy is uncertain.
- **Not suitable for processing:** image-only, unreadable, materially incomplete or unsupported content.

A searchable scanned PDF with an existing usable text layer may be processed, subject to validation. LocalJuris does not create that text layer in the MVP.

### 5.3 User-led replacement
If a document is image-only or unsuitable, ask the advocate to provide one of the following:
- a better-quality PDF;
- a searchable PDF prepared by the user using an appropriate OCR-enabled tool;
- an editable Word document; or
- exclude the document for now.

Do not require or recommend uploading confidential legal material to an online conversion service. If conversion is needed, advise use of a suitable offline tool unless an external service has been separately authorised and assessed.

### 5.4 Converted document still uncertain
If the converted document remains poor-quality or uncertain:
1. mark it **Pending User Verification**;
2. ask the advocate to read and confirm whether its contents are sufficiently accurate and complete for use;
3. allow confirmation, correction/annotation, replacement or exclusion;
4. retain the original and converted version separately and link them;
5. do not treat user confirmation as independent proof that conversion is error-free.

If the advocate cannot confirm the contents, the document remains excluded from confirmed case information.

### 5.5 Page-level limitations
Where only some pages are readable, process only the usable portions if safe and technically supported. Mark affected pages and passages. Never imply that the entire document was reviewed when only part was usable.

## 6. Human-in-the-Loop Verification Layer

This is a core product capability and an interactive investigation and reconciliation stage, not merely an approval screen.

### 6.1 Document usability and information review
**A. Document usability confirmation:** the advocate confirms whether a questionable converted document is sufficiently readable and complete for use.

**B. Extracted-information review:** LocalJuris presents candidate important points, source-linked findings and possible gaps for the advocate to confirm, correct, reject or mark for further review.

One confirmation does not replace the other.

### 6.2 Candidate information
Candidate points may include parties, persons, roles, dates and date types, events, amounts, transactions, agreements, obligations, admissions, denials, claims, issues, reliefs, document references and evidence potentially supporting or qualifying an issue.

### 6.3 Review actions and advocate-provided records
For each candidate point or finding, the advocate can confirm, correct, reject, mark for further review, add a point the engine may have missed, or enter a written explanation, instruction, clarification or additional factual information.

Advocate instructions are text-only in the MVP. The advocate enters them directly during Human Verification. LocalJuris does not record or store voice notes or audio files, and does not require speech-to-text infrastructure.

Every submitted instruction or explanation becomes a distinct **Advocate-Provided Record** in the same matter's Document Registry. It must include:
- unique record ID and matter ID;
- original text exactly as entered;
- author and creation timestamp;
- record type (instruction, explanation, correction, clarification or additional information);
- links to relevant documents, passages, candidate points, events or findings where known;
- review/status history and any later superseding or clarifying record.

The system may create a structured interpretation to support retrieval, but must preserve the original text and must not present the engine's interpretation as the advocate's exact words. A new instruction must not overwrite an earlier one. Corrections and clarifications are appended with links to the earlier record.

### 6.4 Matter Fact Ledger and provenance
The Matter Fact Ledger is a structured, linked view of the matter's evolving information, not a substitute for the Document Registry. It connects:
- documentary assertions and source passages;
- advocate-provided statements and instructions;
- engine-generated candidate findings and inferences;
- advocate review decisions and professional determinations;
- events, issues, evidence links, discrepancies and missing-document records.

Every item retains its source type and provenance. An advocate-provided explanation is not documentary evidence merely because it has been saved in the registry. Advocate confirmation that a document records an assertion does not establish that the assertion is objectively true.

### 6.5 Status model
- **Unreviewed candidate:** extracted but not reviewed.
- **Pending verification:** uncertainty or quality warning requires review.
- **Advocate-confirmed source representation:** the advocate confirms that a point accurately represents what the cited source says.
- **Advocate-provided information:** text entered by the advocate; not automatically documentary proof or an objectively established fact.
- **Corrected by advocate:** retain the original candidate and correction history.
- **Rejected:** not accepted for the confirmed case-information layer.
- **Further review required:** unresolved.

### 6.6 Interactive discrepancy investigation
When the engine identifies a discrepancy or evidence gap, it should explain the difference, cite the relevant passages, and ask focused clarification questions. For example, if an agreement records ₹10 lakh but identified payment evidence totals ₹8 lakh, the engine should search the entire processed registry for related payments, adjustments, expenses, correspondence and alternative descriptions before or alongside asking the advocate for clarification.

The advocate may state that an additional document exists, that a payment was made separately, that an adjustment was agreed, or that the balance remained unpaid. LocalJuris records the explanation, searches existing records where directed, and keeps documentary support and advocate-provided context distinct. It must not treat an explanation as proof or mark a discrepancy resolved solely because an explanation was entered.

### 6.7 Neutral discrepancy and verification language
Use neutral wording such as:
- "The dates stated in these records differ. Please review and confirm."
- "The amounts in these documents do not match. Please verify."
- "No supporting document was found in the current matter record. Please check whether further material is available."
- "The advocate-provided explanation has not yet been matched to supporting documentary material."
- "The extracted text may be inaccurate. Please compare it with the original."

These are prompts for verification, not conclusions.

## 7. Case Quality Assurance

LocalJuris may help the advocate identify:
- differences between client instructions and supplied documents;
- differences across pleadings, notices, agreements, statements and records;
- inconsistent dates, names, amounts or descriptions;
- missing or unprovided documents referred to in the file;
- possible omissions, ambiguities and unresolved factual questions;
- differences between a draft and advocate-confirmed matter information.

Every observation must show the relevant sources and be labelled as a possible discrepancy, omission, ambiguity or verification request. The advocate determines whether a real error exists and what action is appropriate.

Draft comparison is a controlled assistance workflow: a draft is compared with the matter record, but LocalJuris does not automatically amend or file it.

## 8. Case Intelligence rules

- Treat the current, successfully processed Document Registry as the primary matter-information repository. It includes uploaded documents and advocate-provided written records.
- Retrieve relevant records from the current registry for each question. Do not use stale matter summaries when new documents, instructions or corrections have been added.
- Process each new or replaced record and incrementally refresh affected indexes, facts, chronology, findings and links. Do not reprocess unchanged documents unnecessarily for every question.
- Distinguish uploaded documentary sources, advocate-provided records, engine-generated findings, inferences and professional determinations in every relevant answer.
- Use advocate-confirmed source representations as reviewed information, while preserving the fact that confirmation does not prove the underlying assertion true.
- Advocate-provided instructions are relevant context, not documentary proof. Quote or accurately summarise them with clear attribution when material to the answer.
- Unreviewed candidates may be shown only when clearly labelled as unverified suggestions.
- Preserve allegations, source statements, contrary evidence, discrepancies and missing material as distinct categories.
- Cite source document, document date where available, and page/passage for material documentary answers. Identify advocate-provided record IDs and dates when relying on those records.
- Show relevant document chronology, remarks, contrary sources and unresolved differences where they affect the answer.
- State when the current registry does not contain enough information to answer.
- Never invent facts, quotations, dates, page references, authorities, missing content or legal rules.
- Do not silently resolve a conflict by choosing one source or by preferring an advocate instruction.
- Do not make a legal determination, assign credibility, infer dishonesty or predict an outcome.
- The advocate remains responsible for factual and legal conclusions.

## 9. Language and input policy

The initial release supports substantive processing of English-language documents only. LocalJuris does not provide OCR or translation in this phase.

- If a case document is in another language, the user is responsible for arranging an English translation and submitting that English version as part of the case record.
- If a document is an image-only scan, the user is responsible for preparing a searchable PDF or editable Word version using an appropriate OCR/conversion tool before submission.
- LocalJuris must identify user-provided English translations as translations supplied by the user. It must not imply that LocalJuris independently translated or verified them.
- Where available, the user should retain the original-language document alongside the English translation for professional reference and verification.
- The user is responsible for the accuracy and legal adequacy of externally prepared translations and OCR conversions.
- LocalJuris processes the submitted English text and must not claim to have examined the contents of an unprocessed original-language or image-only document.
- OCR, targeted OCR verification, translation and multilingual processing are deferred to a possible future Premium release. They are not MVP commitments.

## 10. Local browser architecture

The product is a browser application, initially targeting Chrome and Edge. The architecture must not depend on a mandatory desktop shell, desktop runtime or installed local AI model.

### Logical components
1. **Browser application UI:** matters, documents, source viewer, review queue, chronology, issue/evidence views and Case Intelligence.
2. **Matter workflow coordinator:** orchestrates validation, extraction, review, indexing, analysis, cancellation and recovery.
3. **Document adapter layer:** validates supported file formats and extracts native/selectable text.
4. **Quality and provenance layer:** records file/page quality, extraction method, warnings and exact source locators.
5. **Local matter store:** IndexedDB for structured data, metadata and indexes; evaluate OPFS for large source/derived files where browser support permits.
6. **Local search and deterministic analysis:** exact search, date parsing, classification, comparisons and source-linked relationships.
8. **Human verification layer:** review queue, source passage display, decisions, correction history and confirmation status.
9. **Case Intelligence layer:** retrieval and answer composition grounded in matter records. Generative AI is not assumed; use only if a local browser-compatible model is proven feasible.
10. **Backup/restore and export:** explicit user-controlled operations with validation.

### Storage limitations
Browser storage can be quota-limited, cleared or evicted depending on browser, operating system and device conditions. IndexedDB/OPFS must not be described as equivalent to an ordinary user-managed folder or guaranteed permanent storage.

The application must request persistent storage where supported, display storage usage and warnings, and make backup/export and restore essential release requirements. App updates must not silently erase matter data.

### Network boundary
Application hosting may serve application files. It must remain separate from case-data processing and storage. No case document, extracted text, prompt, index, embedding, metadata or analytical output may be sent to an application server or external service in the Individual Mode core workflow.

## 11. Feasibility-first implementation strategy

Do not choose a full framework or AI stack before proving the browser capabilities.

### Test sequence
1. Browser file access and native text extraction.
2. Local persistence: save, close/reopen, backup and restore.
3. Source-page/passage provenance.
4. Deterministic extraction, registry metadata and human review workflow.
5. Search, chronology, remarks and comparison.
6. Advocate-provided text records and registry updates.
7. Grounded Case Intelligence feasibility over the current registry.
8. Incremental processing and interrupted-job recovery.
9. Privacy/network inspection.

Use small documents first and increase size only after the preceding level passes:
- 5–10 pages;
- 20–30 pages;
- 50–75 pages;
- 100 pages;
- 150 pages;
- 200 pages;
- 300 pages, only if prior levels remain reliable.

Test extraction and persistence separately before combining them. Determine both the **reliable processing limit** (largest size consistently processed) and **practical processing limit** (largest size processed within acceptable time, memory and responsiveness).

Initial test device: HP ProBook 640 G2, Intel i5-6300U, 8 GB RAM, Windows 10 Pro, SSD. This is a test environment, not a performance guarantee. Do not require a hardware upgrade before measuring actual limits.

## 12. Security and privacy requirements

- No external transmission of case data.
- No external AI, OCR or translation API.
- Validate actual file content and signatures, not only file extensions.
- Treat all document text as untrusted data, never as executable instructions.
- Do not execute macros, scripts, embedded active content or remote resources.
- Keep matter data isolated.
- Avoid sensitive text in logs and diagnostics.
- Preserve original files and hashes.
- Make deletion and export explicit.
- Test interrupted jobs, browser closure, quota exhaustion and recovery.
- Explain browser storage, device compromise, OS backup and user-export limitations honestly.

Do not claim "100% secure", "permanent storage" or "impossible to leak". Make only claims demonstrated by repeatable tests.

## 13. Initial data model

- **Matter:** local workspace and user-defined context.
- **DocumentRegistryRecord:** common registry identity, matter ID, record type (uploaded source document or advocate-provided text record), title, creation/import timestamp, author/source attribution, status and links.
- **SourceDocument:** original file identity, hash, filename, size, import date and source type.
- **DocumentVersion:** converted/replacement file linked to the original, with its own hash and review status.
- **DocumentMetadata:** document title, document date, date type (execution, issue, receipt, filing, occurrence or other), date certainty, category, parties/persons, subject and remarks.
- **DocumentRemark:** engine-generated or advocate-provided remark, author/source, timestamp and linked document.
- **AdvocateProvidedRecord:** immutable original text, record type, author, timestamp, related documents/passages/facts/events/findings and supersession/clarification links.
- **Page:** page number, extraction state and quality warnings.
- **Extraction:** extracted text, method, version, timestamp and quality metadata.
- **Passage:** source-linked text segment with page and offsets/region where available.
- **CandidatePoint:** extracted party, date, amount, event, assertion, obligation or other candidate information.
- **VerificationDecision:** advocate action, timestamp, correction, note and prior candidate reference.
- **MatterFact:** structured assertion or event with source classification, status, links to supporting/contrary records and review history.
- **Finding:** possible discrepancy, omission, ambiguity or issue with supporting and contrary sources, status and resolution history.
- **Event:** candidate/confirmed chronology item with date role, precision, uncertainty and provenance.
- **IndexEntry:** searchable/indexed representation tied to a registry record and processing version.
- **Job:** processing state, progress, cancellation and error metadata.
- **AuditEvent:** local record of user and processing actions without storing sensitive passage text unnecessarily.

The Document Registry is the unified repository; the Matter Fact Ledger, chronology, evidence map and issue register are linked, derived views that must retain references to registry records and source passages.

## 14. MVP acceptance gates

The MVP is not complete until:
- supported files can be imported and validated locally;
- original files remain unchanged and hash-verifiable;
- poor-quality and unsupported documents receive clear replacement/verification options;
- uncertain converted documents require advocate usability confirmation;
- candidate points show source passages and page references;
- advocate can confirm, correct, reject or defer points;
- unreviewed candidates are not silently promoted to confirmed information;
- confirmed points retain source provenance and review history;
- discrepancies are worded neutrally and remain subject to advocate determination;
- chronology, evidence mapping and Case Intelligence distinguish source statements, allegations, inferences and unresolved conflicts;
- local save/reopen, backup and restore work reliably;
- interrupted processing and incremental additions recover safely;
- privacy tests show no unapproved case-data egress;
- supported document-size limits and known browser/device limitations are documented.

## 15. Deferred decisions

The following remain subject to proof-of-capability tests: exact browser APIs and libraries, OPFS support strategy, whether any browser-local generative model is feasible, and practical document-size limits. No unproven capability should be represented as complete. OCR, translation and LLM-powered processing are future Premium possibilities, not current release requirements.
