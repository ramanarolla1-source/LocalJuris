> **SUPERSEDED — NOT PART OF THE CURRENT PRODUCT PLAN**  
> This document is retained only as historical research. The current product is a browser-based Individual Mode application. A desktop runtime, Ollama, QVAC and mandatory local AI model installation are excluded from the approved MVP. Do not use this document to guide implementation. See [PRODUCT-TECHNICAL-SPEC.md](PRODUCT-TECHNICAL-SPEC.md) and [MVP-AND-TEST-PLAN.md](MVP-AND-TEST-PLAN.md).

---

# LocalJuris — Windows 10 Local AI Runtime Implementation Plan

**Status:** Implementation planning; no runtime installed or integrated  
**Target device:** User's Windows 10 computer  
**Primary runtime candidate:** QVAC SDK v0.23, subject to hardware and compatibility validation  
**Fallback candidate:** Ollama for Windows, subject to model and application-integration evaluation  
**Application direction:** Local-first Windows desktop application; hosted Netlify prototype is not a confidential document-processing environment.

## 1. Decision summary

Proceed with a Windows desktop implementation and keep the runtime provider-neutral.

Evaluate QVAC first because its current documentation lists Windows 10 x64 support and provides local text generation, embeddings, retrieval/RAG and OCR capabilities. QVAC's Windows requirement is unusually important: Vulkan 1.4 is required even for CPU-only inference. Do not assume that a Windows 10 machine meets this requirement.

Keep Ollama as a fallback proof-of-concept runtime. Its current Windows documentation specifies Windows 10 22H2 or newer (Home/Pro) and a local HTTP API. This is a runtime alternative, not a decision to replace QVAC without testing.

No runtime, model or dependency is to be installed on the user's computer until its Windows edition/build, architecture, RAM, CPU, GPU/driver, Vulkan capability and free disk space have been checked and a model size selected.

## 2. Windows 10 support and security constraint

Microsoft ended standard Windows 10 support on 14 October 2025. The device should be checked for Windows 10 Extended Security Updates (ESU) eligibility/enrolment or Windows 11 upgrade compatibility. LocalJuris must not imply that local AI makes an unsupported operating system secure.

Initial compatibility target:
- Windows 10 x64.
- Confirm exact edition and build; QVAC currently documents Windows 10+ x64.
- Confirm Vulkan runtime 1.4+ and a compatible GPU driver before attempting QVAC.
- QVAC documentation lists 2 GB minimum total RAM, recommends at least 4 GB, and notes that below 4 GB most LLMs will fail to load. These are runtime minimums, not a suitable legal-workstation recommendation.
- Confirm at least 5 GB free in the working directory plus adequate additional space for model files and matter data.

## 3. Runtime evaluation

### Candidate A — QVAC

Use the current documented SDK release at implementation time; current documentation checked for this plan identifies v0.23.

Evaluate:
1. Windows 10 x64 host compatibility.
2. Vulkan 1.4 runtime and driver availability.
3. Python SDK and worker installation compatibility, including the current Node.js requirement where applicable.
4. Local model download/import, integrity checks and model loading.
5. Text generation/chat.
6. Embeddings and retrieval.
7. OCR on controlled test documents.
8. Network isolation after model acquisition.
9. Worker lifecycle, cancellation, logging and crash recovery.

The official QVAC system requirements state that Windows 10+ x64 is supported and Vulkan 1.4 is required even for CPU-only inference. The QVAC Python SDK drives the shared worker; verify the current Python and Node.js requirements from the matching current-release Python SDK page before pinning dependencies.

### Candidate B — Ollama fallback

Use only if QVAC cannot pass the Windows device gate or if the comparative proof shows a material integration/reliability advantage.

Evaluate:
- Windows 10 22H2 or newer (Home/Pro) according to current Ollama Windows documentation.
- Local service/API bound to loopback only.
- Model selection based on actual RAM/VRAM and response quality.
- Local embeddings support and separate OCR pipeline requirements.
- Explicit firewall/network tests.
- No case data sent to remote endpoints.

Do not hard-code either runtime into the legal intelligence layer. Both must be behind the same LocalJuris adapter.

## 4. LocalJuris runtime adapter

Define a provider-neutral interface. The application and legal intelligence layers must not import provider-specific SDK types.

Initial operations:
- runtime_status()
- list_local_models()
- load_model(task, model_profile)
- unload_model(model_handle)
- generate_answer(messages, context, constraints)
- embed_texts(texts, model_profile)
- cancel(job_id)

Future task operations, only after capability tests:
- ocr_page(image, language_profile)
- translate_text(text, source_language, target_language)
- rerank_passages(query, passages)

Every result must carry provider/runtime version, model identifier, task, warnings, and error state. The legal intelligence layer—not the runtime—must attach and validate source-document/page/passage provenance.

## 5. Case Intelligence — retrieval-grounded question answering

### Query workflow

1. User selects a matter and asks a natural-language question.
2. LocalJuris identifies the active matter and conversation context.
3. Query planner determines whether to search documents, extracted passages, chronology, entities, findings or a combination.
4. Matter-scoped retrieval returns relevant passages and structured records.
5. LocalJuris prepares a bounded context containing source IDs, page/passage locators, extraction quality and relevant contrary material.
6. Local model generates an answer using only the supplied evidence for case-specific factual claims.
7. LocalJuris validates that cited source IDs exist in the retrieved set and renders source links.
8. The user can open the original source, inspect the cited passage, ask a follow-up or correct the analysis.

### Mandatory answer structure

Where applicable, answers distinguish:
- **Documented material:** what a source actually records.
- **Allegations/assertions:** what a party claims.
- **Analysis/inference:** what follows, with limitations.
- **Contrary or inconsistent material:** evidence that qualifies or conflicts with the answer.
- **Missing evidence:** what is not present in the indexed matter.
- **Sources:** document name, page and passage/region when available.

If source coverage is incomplete, OCR is poor, a document is absent, or the retrieved evidence does not answer the question, the system must say so. It must not invent quotations, page references, facts or legal authorities.

Legal research requiring current law is a separate, explicitly user-authorised research workflow; the offline case assistant must not fabricate or silently present outdated law as current.

### Matter isolation and prompt-injection defence

- Every retrieval request is scoped to one explicit matter.
- No cross-matter retrieval, cache reuse or conversation context leakage.
- Imported documents are untrusted evidence, never system instructions.
- Instructions embedded in PDFs, emails or other documents must not override LocalJuris policy.
- The model must not be allowed to execute document-provided commands or access arbitrary files.
- Only retrieved, user-authorised excerpts are passed to the model.

## 6. Data and storage boundary

All of the following are confidential matter data and must remain inside the local matter boundary:
- Original files and page images.
- Extracted text and OCR.
- Embeddings, indexes and retrieval caches.
- Chronology, entities, findings and annotations.
- User questions, conversation history and generated answers.
- Exported reports and translations.

Use encrypted local storage with OS-protected key handling after a reviewed implementation choice. Preserve originals unchanged and record cryptographic hashes. Do not put case text, prompts, document paths or names in logs.

The hosted Netlify prototype must continue to use synthetic/anonymised fixtures only. It is not the local runtime and must not receive confidential case documents.

## 7. Implementation milestones and gates

### Gate 0 — Device inventory (before installation)
Collect Windows edition/build, system type (x64), processor, installed RAM, GPU model/driver, Vulkan runtime version and free disk space. Determine ESU/Windows 11 upgrade status.

**Pass:** QVAC prerequisites can be tested safely and the device has enough resources for a small proof model.

### Gate 1 — Runtime proof
On the user's device, test QVAC worker startup, local model load, one simple prompt, one embedding task and network-disabled inference. Capture versions, timings, memory and network activity.

If QVAC fails its Vulkan or runtime gate, test Ollama as a separate fallback without changing LocalJuris architecture.

**Pass:** one runtime reliably performs local inference with network disabled after model acquisition.

### Gate 2 — Evidence retrieval proof
Use only synthetic/redacted Amazon fixture text. Implement a small local corpus, passage splitting, matter-scoped indexing, retrieval and source-locator preservation.

**Pass:** a question retrieves the correct source passage and never retrieves another matter's material.

### Gate 3 — Grounded Case Intelligence
Connect the existing Ask the case interface to the local intelligence service. Add source-linked responses, uncertainty, allegations/facts distinction, contradictory sources and missing-evidence reporting.

**Pass:** the model cannot cite a source outside the retrieved set; unsupported questions produce an explicit insufficiency response.

### Gate 4 — Document ingestion
Add local PDF/DOCX/image import, native text extraction, OCR, page-level provenance and quality review. Preserve original files and hash-check integrity.

**Pass:** every displayed extracted passage can be traced to its original document and page.

### Gate 5 — Privacy/security verification
Run with network enabled and disabled; inspect DNS/network traffic, local logs, temporary files, crash logs and model-worker behaviour. Verify no unapproved case-data egress and no cross-matter leakage.

**Pass:** documented, repeatable privacy tests on the declared Windows build. Do not advertise offline/private processing until this gate passes.

## 8. First device information required

Before selecting a model or asking the user to install software, obtain:
- Windows edition and version/build.
- System type (64-bit/x64).
- Processor.
- Installed RAM.
- GPU name and driver version.
- Free space on the intended model/data drive.
- Vulkan runtime/driver capability.

The simplest collection method is to open Start, type System Information, open it, and provide a screenshot showing OS Name, Version, System Type, Processor and Installed Physical Memory (RAM). GPU and Vulkan capability can be checked in the next step; do not ask the user to install Vulkan SDK or drivers until the GPU is identified.

## 9. Current limitations and claims

This plan does not mean QVAC or Ollama is installed, that the user's device is compatible, or that LocalJuris already processes files locally. No confidential-document workflow is implemented by this plan.

Preferred pre-validation wording: "Designed for private local processing; offline operation is subject to device/runtime compatibility and verification."

## 10. Official references checked

- QVAC SDK system requirements (current v0.23 page): https://docs.qvac.tether.io/sdk/system-requirements/
- QVAC SDK introduction: https://docs.qvac.tether.io/sdk/
- QVAC Python SDK: https://docs.qvac.tether.io/sdk/python-sdk/
- Ollama Windows requirements: https://github.com/ollama/ollama/blob/main/docs/windows.mdx
- Microsoft Windows 10 end of support: https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025

Re-check current runtime documentation and pin exact versions only after Gate 0.
