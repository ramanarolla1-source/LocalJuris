# LocalJuris

**Private Legal Document Intelligence — Processed Locally.**

LocalJuris is a browser-based legal document organisation and intelligence application for individual advocates. It helps an advocate understand a case file, review extracted information, identify possible discrepancies and missing material, and ask questions grounded in the matter record.

## Product principles

- **Individual advocate first:** the current release is for one advocate working on one device.
- **Local processing:** case documents and derived matter information remain on the user's device during processing.
- **Unified matter record:** uploaded documents and advocate-provided written records entered during Human Verification are maintained in one matter-scoped Document Registry, with their sources clearly distinguished.
- **Chronology and remarks:** document dates, date types, engine remarks and advocate remarks help explain each record's place and significance in the matter.
- **Human-in-the-Loop verification:** extracted points and advocate-provided records are reviewed and retained with provenance and history.
- **Neutral verification:** highlight possible discrepancies and matters requiring review; do not accuse or assign blame.
- **Evidence traceability:** material points and findings link to source documents and page/passages where available.
- **Measured claims:** browser storage, language support, document-size limits and privacy properties must be demonstrated by tests.

## Fixed Individual Mode workflow

1. Create the matter and establish its context.
2. Import documents and assess readability, language and processing suitability.
3. Classify and organise documents in the Document Registry, recording document dates, date types, categories, parties, subjects and remarks.
4. Extract source-linked information and construct a chronology that distinguishes document dates from event dates.
5. Identify possible discrepancies, missing documents, insufficient evidence and clarification questions.
6. Conduct Human Verification. The advocate may confirm, correct, reject or defer candidate information and enter written explanations, instructions and additional information. Each advocate-provided entry is saved as a clearly identified record in the same matter's Document Registry.
7. Update the Matter Fact Ledger, chronology, issue/evidence links and unresolved findings without overwriting source records or review history.
8. Ask Case Intelligence questions grounded in the current Document Registry and its processed, indexed records.

Case Intelligence must distinguish uploaded documentary sources, advocate-provided records, engine findings, inferences and professional determinations. It must cite sources and disclose unresolved or unsupported matters.

## Current scope

- Browser application targeting Chrome and Edge.
- Local matter processing and storage.
- PDF, DOCX and TXT, subject to validation.
- Native/selectable text extraction.
- Document quality validation and user-led replacement.
- Advocate review, correction and confirmation of extracted points.
- Chronology, evidence mapping, neutral discrepancy highlighting and source-grounded Case Intelligence.
- Local backup, restore and explicit export.

## Language and input requirements

- English-only substantive document processing.
- Users are responsible for obtaining English translations of non-English case documents and submitting those translations where the documents are integral to the matter.
- Users are responsible for preparing searchable text versions of image-only scans. LocalJuris does not perform OCR in this release.
- User-provided translations must be identified as such and must not be represented as independently verified by LocalJuris.

## Explicit exclusions from this phase

- Corporate Mode and collaboration.
- QVAC.
- Built-in OCR and scanned-document conversion.
- Cloud document processing/storage.
- External AI, OCR and translation APIs.
- Mandatory desktop application/runtime or local AI model installation.

Only English documents containing usable, digitally readable text can be substantively processed. Image-only scans must be converted by the user into a searchable PDF or editable Word document using an appropriate external/offline tool. Documents in other languages must be translated into English by the user before submission. LocalJuris does not provide OCR or translation in the initial release.

## Development status

The repository contains an early UI prototype. Its presence does not mean the document-processing, persistence, verification or Case Intelligence engines are implemented. Work proceeds through feasibility tests and acceptance gates documented in `docs/MVP-AND-TEST-PLAN.md`.

## Key documents

- `docs/PRODUCT-TECHNICAL-SPEC.md` — product definition, architecture and workflow.
- `docs/MVP-AND-TEST-PLAN.md` — feasibility sequence and acceptance tests.
- `docs/PRIVACY-AND-SECURITY.md` — local data boundary, risks and verification requirements.

Legacy planning documents referring to desktop-first development, OCR in the first release or QVAC are not governing specifications for the current Individual Mode MVP.

## Disclaimer

LocalJuris assists legal professionals with document organisation and case preparation. It does not replace the advocate's factual assessment, legal judgment or responsibility for professional work.
