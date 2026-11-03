# LocalJuris

**Private Legal Document Intelligence — Processed Locally.**

LocalJuris is a privacy-first legal document intelligence project designed to process confidential legal materials on the user's device.

## Project principles

- **Local-first processing:** document contents should remain on the user's device during local workflows.
- **Privacy by design:** no document content, extracted text, embeddings, prompts, or derived evidence should be transmitted to external services without explicit user authorization.
- **Evidence traceability:** analytical findings must link back to source documents and precise locations.
- **Human oversight:** outputs support legal professionals and do not replace legal judgment.
- **Measured claims:** offline operation, data isolation, and network behaviour must be verified through testing before being represented as guarantees.

## Initial development direction

The first milestone is a reliable single-device document workflow:

1. Import and inventory legal documents.
2. Assess document completeness and page quality.
3. Extract text with page-level provenance.
4. Support OCR for scanned documents.
5. Organise evidence and chronology.
6. Provide grounded retrieval and document analysis.
7. Support translation while preserving original source text.
8. Produce traceable reports for professional review.

## QVAC integration

QVAC is being evaluated as a local AI runtime for capabilities such as OCR, language processing, embeddings, retrieval, and translation. Integration will be based on verified SDK APIs and compatibility tests. QVAC capability claims will not be treated as proof that LocalJuris itself is secure or offline.

## Development status

This repository is at its foundation stage. Architecture, privacy controls, SDK compatibility, threat model, and acceptance tests must be specified before implementation claims are made.

## Scope boundary

The initial release prioritises a single-device workflow. Peer-to-peer or multi-device processing is deferred until the local workflow, data boundaries, and security properties are demonstrated.

## Disclaimer

LocalJuris is a software project, not a law firm or legal advice service. All generated analysis must be reviewed by a qualified legal professional.
