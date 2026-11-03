# LocalJuris — Privacy and Security Requirements

**Status:** Draft threat model for review  
**Platform scope:** macOS and Windows desktop first; mobile companion deferred  
**Security objective:** Confidential legal materials remain under the user's control and are not transmitted during core local workflows.

## 1. Security promise and limits

LocalJuris is designed for local processing. The application must not silently send case documents, extracted text, prompts, embeddings, metadata or analytical outputs to remote systems.

"Local-first" is not automatically equivalent to "air-gapped", "zero network activity", "encrypted end-to-end" or "forensically unrecoverable". Those claims require separate technical evidence.

Core offline operation means that, once the application, models and required dependencies are present, the defined document workflows continue with network access disabled.

## 2. Data classification

### Highly confidential case data
- Original legal documents and evidence files.
- Extracted text, OCR output and page images.
- User prompts and conversations containing case facts.
- Embeddings, indexes, summaries, chronology and findings.
- Names, addresses, case numbers and matter metadata.
- Translations, annotations and exported reports.

### Operational metadata
- Application version, runtime version, model identifiers and processing status.
- Error diagnostics and performance measurements.

Operational metadata can itself reveal sensitive matters. Keep it local by default and exclude case names, document text, prompts and paths from diagnostic logs.

## 3. Device boundary and transfer policy

### Version 1
- Each matter is processed and stored on one authorised desktop/laptop.
- No mobile-to-desktop transfer protocol is required for v1; users import files directly on the desktop device.
- No cross-device sync, remote access, peer-to-peer agent mesh or cloud relay.
- macOS and Windows must each undergo separate privacy and security verification because their storage, keychain, firewall, logging, backup and runtime behaviours differ.

### Future mobile companion (not v1)
- Treat the phone as an untrusted external source until paired and authenticated.
- Require explicit pairing and transfer approval on both devices.
- Encrypt the transfer channel and authenticate both endpoints.
- Do not use cloud relay or third-party messaging as a hidden fallback.
- Display the target matter and destination before import.
- Define temporary-file retention and deletion on the mobile device.
- Log the transfer event locally without logging document contents.
- Re-run threat modelling before introducing mobile capture, local Wi-Fi, USB or other transfer mechanisms.

## 4. Threat actors and threat scenarios

1. **Unintended network egress:** a runtime, model service, update checker, crash reporter or dependency transmits data.
2. **Malicious document content:** a PDF or office document contains prompt injection, macros, embedded objects, malformed structures or exploit payloads.
3. **Compromised local account/device:** another user or malware reads matter files, memory, caches or temporary files.
4. **Data remnants:** deleted documents remain in temporary directories, swap, backups, thumbnails, crash dumps or filesystem snapshots.
5. **Supply-chain compromise:** malicious package, model, plugin or update introduces code or changes network behaviour.
6. **Model or retrieval manipulation:** poisoned documents or instructions in evidence influence the model's response.
7. **Weak encryption/key handling:** keys are hardcoded, logged, stored beside encrypted data or inadequately protected.
8. **Unsafe export:** user exports or shares sensitive material to an unintended destination.
9. **Model download substitution:** an unverified model file is downloaded or replaced.
10. **Cross-matter leakage:** cached prompts, retrieval results or indexes from one matter appear in another.

## 5. Required controls

### Network isolation
- Core processing must not require internet connectivity after assets are installed.
- No remote inference endpoint in the default configuration.
- No automatic document sync, cloud backup, telemetry upload or remote crash report.
- Model downloads and application updates must be separate, visible and user-authorised.
- Provide a strict offline mode that blocks application-originated outbound connections where supported by the platform.
- Test actual network traffic with packet capture/firewall monitoring; configuration flags alone are insufficient evidence.
- If optional online features are later introduced, require per-feature consent, disclose the exact data transmitted and keep them disabled by default.

### Document sandboxing
- Treat all imported content as untrusted data, never as system instructions.
- Do not execute macros, scripts, embedded files or active content.
- Use maintained parsers and process risky formats in a restricted worker where feasible.
- Limit file size, page count, decompression ratio, processing time and memory use.
- Validate file signatures and handle malformed files safely.
- Disable automatic external-resource loading from documents.
- Prompt-injection instructions inside evidence must not override application policy or user instructions.

### Local storage
- Use reviewed, platform-appropriate authenticated encryption for matter data at rest.
- Protect encryption keys using OS key storage where available; do not invent custom cryptography.
- Separate keys from encrypted data and document recovery implications.
- Encrypt databases, indexes, caches, thumbnails and temporary artefacts where they contain case data.
- Use per-matter access boundaries and prevent retrieval across matters.
- Avoid storing sensitive text in logs, filenames or telemetry.
- Document backup behaviour and ensure backups are encrypted if they contain matter data.

### Runtime and model controls
- Pin tested runtime and dependency versions.
- Verify model provenance, expected hashes/signatures where available, licence and model metadata.
- Show model source, size, version and hardware requirements.
- Do not load untrusted plugins or model code into the application process.
- Keep QVAC behind a provider adapter and restrict its file/network access to what the selected task requires.
- Review QVAC worker, registry, model-download and RPC behaviour before making privacy claims.

### UI and export
- Display matter context clearly to reduce wrong-matter actions.
- Require explicit confirmation for exports and deletion.
- Show full export destination and selected files.
- Never auto-email, upload or share a report.
- Provide a local audit trail of import, processing, export and deletion actions without recording sensitive content.

## 6. Data lifecycle

1. **Import:** validate file; calculate hash; record source metadata; do not alter original.
2. **Processing:** create derived artefacts in the matter's protected workspace.
3. **Indexing:** keep text, embeddings and vector indexes local and matter-scoped.
4. **Analysis:** send only the minimum necessary context to the local model runtime.
5. **Export:** user chooses content and destination; warn if destination is outside the protected matter workspace.
6. **Deletion:** remove matter artefacts and explain limitations from SSD wear levelling, snapshots, OS backups and external copies.

## 7. Privacy verification

Before claiming that LocalJuris does not transmit case data:
- Run the application with network enabled and inspect outbound connections.
- Run core workflows with network disabled.
- Monitor DNS, TCP/UDP and local IPC activity.
- Inspect application logs, crash reports and temporary files.
- Verify model and worker downloads occur only in the explicit setup phase.
- Verify no document text, prompts, embeddings or derived data appear in network captures.
- Repeat tests separately on supported macOS and Windows versions, hardware profiles and runtime configurations.
- Verify macOS Keychain and Windows credential/key-protection integrations independently.
- Verify OS backup, temporary-file, crash-report and firewall behaviour on each platform.
- Record test environment, build hash, model version, test cases and results.

## 8. Security acceptance criteria

- No unapproved network egress of case data in tested workflows.
- Core workflows pass with network disabled after required assets are installed.
- Imported documents cannot execute active content.
- Prompt-injection text in documents is treated as evidence content only.
- Matter indexes and retrieval are isolated.
- Originals remain immutable and hash-verifiable.
- Sensitive content is absent from logs and crash diagnostics.
- Encryption and key handling are reviewed and tested.
- Export and deletion require explicit user action.
- Known limitations are disclosed in product documentation.

## 9. Residual risks and honest product language

LocalJuris cannot protect a document from a compromised operating system, malware with sufficient privileges, physical access to an unlocked device, screenshots or copies made by an authorised user, or external backups configured outside the application.

Preferred claim before validation: **"Designed for private, local processing; core workflows are intended to operate offline after setup."**

Only after repeatable verification may product language state that specified workflows do not transmit case data. Avoid absolute claims such as "impossible to leak", "100% secure", "zero data egress under all conditions" or "forensically unrecoverable".


## Chronology data protection

Extracted events, normalised dates, date conflicts, timeline views, chronology indexes, case-question prompts and answers are confidential matter data, even when they are derived rather than copied verbatim from a source document.

- Keep event records, relationships, indexes, embeddings and chronology query history within the same local matter boundary as source documents.
- Do not transmit extracted events, date assertions, prompts or timeline summaries to remote services.
- Preserve provenance from every event to its source passage; a generated timeline must not become a detached substitute for the evidence.
- Record user corrections, event merges and review decisions locally with an audit trail, without overwriting original files or source extractions.
- Apply matter isolation, encryption, retention and export controls equally to chronology data and original documents.
