> **SUPERSEDED — NOT PART OF THE CURRENT PRODUCT PLAN**  
> This document is retained only as historical research. QVAC is explicitly excluded from the approved Individual Mode MVP. Do not implement, evaluate or plan QVAC integration under the current phase. The governing scope is in [PRODUCT-TECHNICAL-SPEC.md](PRODUCT-TECHNICAL-SPEC.md) and [MVP-AND-TEST-PLAN.md](MVP-AND-TEST-PLAN.md).

---

# LocalJuris — QVAC Integration Plan

**Status:** Evaluation plan; no QVAC integration implemented  
**Documentation checked:** QVAC SDK documentation, current page identifies v0.23 at review time  
**Primary candidate:** Python client `tetherto-qvac-sdk`; worker/runtime version must be pinned to a tested matching release.

## 1. Why QVAC is being evaluated

QVAC documents local AI capabilities that may support LocalJuris:
- LLM text generation and chat.
- Text embeddings.
- OCR.
- Translation.
- Speech transcription.
- Local model loading and unloading.
- A shared runtime contract across JS/TS, Python and Kotlin clients.

These are vendor-documented capabilities, not proof that LocalJuris has implemented them or that every model, language, device and operating system will meet legal-workflow requirements.

## 2. Current documented SDK shape

The current QVAC SDK introduction identifies:
- JavaScript/TypeScript package: `@qvac/sdk`.
- Python package: `tetherto-qvac-sdk`.
- Kotlin client: `io.tether:qvac-sdk-kotlin`.
- A shared worker/runtime and generated contract.
- Python API imported from `tetherto.qvac_sdk`.
- Python is asyncio-native and exposes a `Client()` context manager.
- Typical Python model lifecycle uses `load_model`, task methods such as `completion`, and `unload_model`.

Do not carry forward the old LexVault Mesh imports `from qvac.sdk import Mesh, AgentManager` or the dependency declaration `qvac-sdk>=1.0.0` without separate verification. They do not match the current documented Python client surface.

## 3. Version policy

- Pin the Python client and worker to a matching tested release.
- Do not use an unbounded dependency such as `>=` for a production runtime.
- Record exact package versions, worker version, model IDs, model hashes, OS, CPU/GPU and driver details in every test report.
- Re-run compatibility tests before upgrading.
- The current documentation page displayed v0.23 at the time this specification was prepared; confirm the release and package availability at implementation time.

## 4. Proposed adapter boundary

LocalJuris must own a provider-neutral interface. The rest of the application must not import QVAC-specific types.

Proposed capabilities:
- `generate_text(request, context) -> result`
- `embed_texts(texts, model_profile) -> vectors`
- `ocr_page(image, language_profile) -> text_blocks`
- `translate_text(text, source_language, target_language) -> translation`
- `load_model(task, model_profile)`
- `unload_model(model_handle)`
- `runtime_status()`
- `cancel(job_id)`

The adapter must normalise results into LocalJuris types with provenance, engine/model metadata, confidence where supplied, warnings and errors.

## 5. Capability-specific evaluation

### LLM inference
Test:
- Model loading from a local filesystem path.
- Inference with network disabled.
- Structured extraction and grounded summaries.
- Long-document chunking and context-window limits.
- Cancellation, memory pressure and unload behaviour.
- Whether the runtime writes prompts or content to logs.

### Embeddings and retrieval
Test:
- Embedding generation locally.
- Stable vector dimensions and model metadata.
- Matter-level index separation.
- Retrieval relevance against a manually labelled legal-document corpus.
- Source passage and page locator preservation outside the vector store.
- Rebuild and deletion of indexes.
- Behaviour when the embedding model changes.

### OCR
QVAC documentation describes OCR using ONNX Runtime and a detection/recognition pipeline. Test:
- PDF page rendering and image preprocessing outside or inside QVAC.
- Printed text, low-resolution scans, skew, rotation, stamps, tables and multi-column layouts.
- Supported language models and language-specific accuracy.
- Bounding boxes and confidence availability.
- Mixed-language pages and handwriting limitations.
- Page-level extraction accuracy against human-verified ground truth.

Do not assume OCR can reliably read handwriting, faded carbon copies, seals or every script.

### Translation
Test:
- Exact supported source/target language pairs in the selected QVAC release.
- Legal terminology, names, dates, amounts, negation, modality and qualifications.
- Paragraph alignment and preservation of original text.
- Ambiguity signalling and human review workflow.
- Offline operation after translation models are installed.

Machine translation must remain a derivative and must not be described as certified translation.

### Runtime and platform
Test separately on macOS and Windows:
- Exact supported OS versions and hardware.
- Node.js/worker requirements for the selected Python distribution.
- CPU-only and supported GPU backends.
- Memory and VRAM use, model loading time and processing speed.
- Worker startup, shutdown, crash recovery and concurrent jobs.
- Whether any SDK feature initiates network access.

## 6. Platform proof-of-compatibility matrix

The proof must not be considered complete after a successful test on only one operating system.

### macOS
- Prioritise Apple Silicon and verify the actual Metal/backend support for the selected QVAC release and models.
- Test memory pressure and unified-memory constraints.
- Verify worker installation, model loading, OCR, embeddings, translation and inference.
- Evaluate Intel Mac support separately; do not promise it unless the tested runtime and models support it.

### Windows
- Test supported Windows 11 configurations.
- Verify CPU fallback and any supported GPU backend (for example, CUDA or other documented backend) against the exact runtime/model combination.
- Test memory/VRAM pressure, worker installation and offline operation.

For both platforms, capture OS build, CPU, GPU, memory, driver/runtime, SDK and worker versions, model IDs/hashes, throughput and network traffic.

## 7. Model acquisition and offline operation

Model registry access or model downloads are network activity. Treat initial model acquisition as a distinct setup workflow:
1. Show the model name, source, size, licence and hash where available.
2. Obtain explicit user approval.
3. Download or import the model.
4. Verify integrity.
5. Record it in a local model inventory.
6. Allow the user to switch to offline mode.
7. Confirm core processing works with network access disabled.

For high-confidentiality deployments, support manual model import from a trusted source and checksum verification.

## 8. QVAC is not the legal intelligence layer

LocalJuris remains responsible for:
- Document ingestion and source inventory.
- Immutable original-file handling.
- Page-level provenance.
- Quality warnings and uncertainty.
- Evidence taxonomy and chronology.
- Legal reasoning safeguards.
- Jurisdiction configuration.
- Human review and export controls.
- Privacy policy and network enforcement.

QVAC supplies model/runtime capabilities only. Do not delegate legal conclusions or evidence classification policy to the runtime.

## 9. Proof-of-compatibility milestone

Create a separate small proof-of-compatibility workspace or test harness before application integration. It should:
- Pin one QVAC Python SDK/worker release.
- Load one small local model.
- Run one inference task offline.
- Generate embeddings for a small text set.
- OCR a known test image.
- Translate one supported language pair.
- Record exact versions, model IDs, timings, memory use and output quality.
- Capture network activity and verify no unapproved egress during inference.

The proof passes only if each claimed capability works on at least one declared macOS configuration and one declared Windows configuration, with network access disabled after model acquisition. A capability that passes on one platform but fails on the other must be marked platform-limited, not advertised as cross-platform.

## 10. Reference documentation

- QVAC SDK introduction: https://docs.qvac.tether.io/sdk/
- QVAC ecosystem: https://docs.qvac.tether.io/ecosystem/
- QVAC Python SDK: https://docs.qvac.tether.io/sdk/python-sdk/
- QVAC OCR: https://docs.qvac.tether.io/sdk/ai-capabilities/ocr/
- QVAC project: https://github.com/tetherto/qvac

Re-check the live documentation before implementation because SDK APIs, release versions, supported models and platform requirements can change.


## 11. Chronology & Case Intelligence — responsibility boundary

Chronology is a LocalJuris application capability, not a QVAC-specific feature.

QVAC may be evaluated for supporting tasks such as candidate date/event extraction, entity extraction, date-expression classification and grounded summarisation. These outputs are unverified candidates and must retain model/runtime metadata and source references.

LocalJuris must own:
- The canonical event and date-assertion data model.
- Distinction between document dates and dates of described events.
- Date normalisation, precision, ranges and timezone handling where applicable.
- Conflict preservation, user review and confirmation.
- Event relationships, deterministic ordering and filtering.
- Source locators, provenance, audit history and matter isolation.
- Chronology retrieval and citations for questions about the case.

Do not rely on an LLM for final chronological sorting or silent resolution of conflicting dates. The chronology engine must remain usable with another AI provider, deterministic extraction or manual event entry.

Potential adapter operations such as `extract_events(...)` or `classify_date_expression(...)` are optional and must only be implemented if the selected QVAC release demonstrably supports the required behaviour. They are not prerequisites for the LocalJuris chronology engine.
