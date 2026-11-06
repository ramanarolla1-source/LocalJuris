# LocalJuris

**Private Legal Document Intelligence — Processed Locally.**

LocalJuris is a browser-based legal document organisation and intelligence application for individual advocates. It helps an advocate understand a case file, review extracted information, identify possible discrepancies and missing material, and ask questions grounded in the matter record.

## Product principles

- **Individual advocate first:** the current release is for one advocate working on one device.
- **Local processing:** case documents and derived matter information remain on the user's device during processing.
- **Human-in-the-Loop verification:** extracted points are reviewed by the advocate before being treated as confirmed case information.
- **Neutral verification:** highlight possible discrepancies and matters requiring review; do not accuse or assign blame.
- **Evidence traceability:** material points and findings link to source documents and page/passages where available.
- **Measured claims:** browser storage, language support, document-size limits and privacy properties must be demonstrated by tests.

## Fixed Individual Mode workflow

1. Build case overview.
2. Identify parties and claims.
3. Organise documents.
4. Construct chronology.
5. Identify disputed facts and possible contradictions.
6. Show evidence supporting each issue.
7. Identify missing documents.
8. Ask Case Intelligence.

## Current scope

- Browser application targeting Chrome and Edge.
- Local matter processing and storage.
- PDF, DOCX and TXT, subject to validation.
- Native/selectable text extraction.
- Document quality validation and user-led replacement.
- Local translation only for tested language pairs.
- Advocate review, correction and confirmation of extracted points.
- Chronology, evidence mapping, neutral discrepancy highlighting and source-grounded Case Intelligence.
- Local backup, restore and explicit export.

## Explicit exclusions from this phase

- Corporate Mode and collaboration.
- QVAC.
- OCR engine integration.
- Cloud document processing/storage.
- External AI and translation APIs.
- Mandatory desktop application/runtime or local AI model installation.

Image-only scans must be replaced with a searchable PDF or editable Word document prepared by an appropriate offline process. OCR is not part of the MVP.

## Development status

The repository contains an early UI prototype. Its presence does not mean the document-processing, persistence, translation, verification or Case Intelligence engines are implemented. Work proceeds through feasibility tests and acceptance gates documented in `docs/MVP-AND-TEST-PLAN.md`.

## Key documents

- `docs/PRODUCT-TECHNICAL-SPEC.md` — product definition, architecture and workflow.
- `docs/MVP-AND-TEST-PLAN.md` — feasibility sequence and acceptance tests.
- `docs/PRIVACY-AND-SECURITY.md` — local data boundary, risks and verification requirements.

Legacy planning documents referring to desktop-first development, OCR in the first release or QVAC are not governing specifications for the current Individual Mode MVP.

## Disclaimer

LocalJuris assists legal professionals with document organisation and case preparation. It does not replace the advocate's factual assessment, legal judgment or responsibility for professional work.
