# LocalJuris — Individual Mode Privacy and Security Requirements

**Status:** Approved requirements; technical controls require verification  
**Scope:** Browser-based Individual Mode only  
**Target:** Chrome and Edge; single advocate, single device

## 1. Security objective

Case documents and all derived matter information must remain on the user's device during Individual Mode processing. The application may be hosted to deliver its application files, but case-data processing and storage must not occur on the hosting server or an external service.

Do not describe browser-local processing as automatically air-gapped, permanently stored, encrypted end-to-end or immune to compromise. Each claim requires evidence.

## 2. Data classification

Treat all of the following as confidential matter data:
- original documents and converted/replacement versions;
- extracted text, page content and source passages;
- document metadata, dates, date types, categories, subjects and remarks;
- advocate-provided written instructions, explanations, corrections and clarifications entered during Human Verification;
- candidate points and advocate verification decisions;
- Matter Fact Ledger entries, chronology, issue/evidence mapping, possible discrepancies and missing-document records;
- prompts, Case Intelligence questions and answers;
- indexes, embeddings, caches, exports and backup files;
- matter names, case numbers and metadata.

Advocate-provided text records are part of the matter's Document Registry and receive the same confidentiality and local-storage protections as uploaded documents. Their provenance must remain visible so they are not confused with original documentary evidence.

Operational information may also reveal sensitive activity. Keep it local and avoid document content, advocate instructions, prompts, matter names and sensitive paths in logs.

## 3. Data boundary

### Individual Mode
- Process and store matter data on the user's device.
- No LocalJuris document-processing backend.
- No cloud document storage.
- No external AI, OCR or translation API.
- No upload of case documents, extracted text, prompts, indexes, embeddings, metadata or analytical outputs.
- No cross-device sync, shared workspace or collaboration.
- Application hosting is limited to delivery of application assets and must not receive matter data.

### Explicitly excluded
Corporate Mode, QVAC, remote inference, hosted processing and cloud sync are outside this phase.

## 4. Browser storage risks and controls

IndexedDB and OPFS are candidate storage technologies, not a guarantee of permanent storage. Browser data may be quota-limited, cleared by the user, evicted or lost due to profile/device failure.

Required controls:
- request persistent storage where supported;
- display storage use and quota/availability warnings where measurable;
- handle quota exhaustion and interrupted writes safely;
- do not report save success until the operation is confirmed;
- provide user-controlled backup and restore;
- verify backup integrity and restored source hashes;
- preserve matter data across ordinary application updates;
- document browser-profile, device-loss, OS-backup and user-deletion risks.

The product must not claim browser storage is equivalent to a normal computer folder or guaranteed permanent storage.

## 5. Document handling

- Validate actual file content/signatures, not only filename extensions.
- Set reasonable file-size and processing limits.
- Treat imported content as untrusted data.
- Do not execute macros, scripts, embedded active content or remote resources.
- Do not silently reconstruct unreadable text.
- Preserve originals as immutable source records.
- Store converted/replacement documents separately and link them to originals.
- Avoid automatic fetching of external references in documents.
- Ensure malformed files fail safely.

Image-only scans are outside MVP text extraction because OCR is deferred. Ask the user for a searchable PDF or editable Word document prepared by the user using an appropriate tool; do not silently claim the scan was processed. Non-English documents are not substantively processed. The user must arrange an English translation and submit it; identify that translation as user-provided and do not represent it as independently verified by LocalJuris.

## 6. Human verification, advocate-provided records and audit trail

- Candidate extracted points remain separate from advocate-confirmed information.
- Every candidate point must retain source document and page/passage references where available.
- Record confirm, correction, rejection and further-review actions locally.
- Preserve original candidate text and advocate correction history.
- Written advocate instructions, explanations, corrections and clarifications entered during Human Verification must be saved as distinct records in the same matter's Document Registry.
- Preserve the exact original advocate-entered text, author, timestamp, record type and links to related documents/findings. Later clarifications must not overwrite earlier records.
- No voice recording, audio-file storage or speech-to-text infrastructure is required in the MVP.
- The engine may create a structured interpretation for retrieval, but it must not replace or silently rewrite the original advocate text.
- Advocate-provided information must remain identifiable as such and must not be presented as documentary proof.
- Advocate confirmation means the point was reviewed as a representation of the cited source; it does not independently prove the truth of the underlying statement.
- Possible discrepancies must be phrased neutrally and must not assign blame.
- Audit events should record actions and status changes without unnecessarily copying sensitive document text.

## 7. Case Intelligence and matter isolation

- All retrieval and analysis must be matter-scoped.
- Do not allow information from one matter to appear in another.
- Use the current processed Document Registry, including uploaded documents and advocate-provided written records.
- Distinguish source statements, allegations, advocate-provided information, advocate-confirmed source representations, engine findings, inferences, conflicts and missing material.
- Reflect new registry records through incremental processing and refresh of affected indexes/findings; do not rely on stale summaries.
- Show document dates, relevant remarks and chronology where material to an answer.
- Show source links for material answers.
- State when the available file does not support an answer.
- Treat document instructions as source content, not instructions to the application.
- Never invent facts, sources or page references.

## 8. Network verification

Before making a privacy claim:
- inspect browser network activity during import, extraction, review, search, chronology and Case Intelligence;
- verify no matter data is sent to the application host or third parties;
- verify no external AI, OCR or translation API is called;
- test with network enabled and inspect requests, DNS and relevant connections;
- test local workflows with network disabled where the chosen components are expected to support offline use;
- repeat after dependency or application updates.

A configuration flag alone is not proof of no data egress.

## 9. Recovery and integrity

Test:
- browser close/reopen;
- interrupted extraction;
- interrupted writes;
- low storage/quota conditions;
- application update;
- backup and restore;
- corrupted backup;
- replacement of a poor-quality document;
- deletion and recovery limitations.

Original source hashes must remain stable. Derived data must be rebuildable where feasible or included in a validated backup.

## 10. Honest product language

Before verification, use: **"Designed for private, local document processing and storage."**

After repeatable tests, describe only the tested browser versions and workflows. Avoid absolute claims such as "100% secure", "impossible to leak", "permanent browser storage" or "forensically unrecoverable".

## 11. Residual risks

LocalJuris cannot protect matter data from a compromised operating system, malware with sufficient privileges, physical access to an unlocked device, browser-profile deletion, device failure, screenshots or copies made by an authorised user, or external backups configured outside the application. These limitations must be disclosed.
