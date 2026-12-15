# LocalJuris

**Deterministic Legal Document Intelligence & Litigation Preparation Workflow.**

LocalJuris is a local-workspace legal intelligence toolkit and AI agent skill package designed to help legal professionals analyze confidential case files—witness statements, affidavits, contracts, invoices, receipts, and transaction records—directly inside their own environment with strict source traceability and mandatory lawyer oversight.

---

## Core Principles

- **Workspace-Scoped Processing:** Designed to operate directly on local project directories (`./case_files/` → `./outputs/`) inside supported AI coding and agent environments (Claude Code, Cursor, GitHub Copilot, and compatible `SKILL.md` hosts), avoiding proprietary cloud storage lock-in.
- **Evidence Traceability:** Every extracted claim, chronology entry, discrepancy, and cross-examination question must link directly back to its source file, page/paragraph marker, and verbatim quote.
- **Deterministic Structure over Generic Summarization:** Replaces open-ended chat summaries with an auditable, step-by-step analytical pipeline.
- **Human-in-the-Loop Oversight:** Outputs are structured drafts for professional review and verification; LocalJuris assists legal workflows and does not replace qualified legal judgment.
- **Measured Claims:** Data handling and network behavior depend on the user's configured host environment and model provider; LocalJuris does not claim air-gapped or zero-network operation unless verified within the user's own deployment setup.

---

## What LocalJuris Does

LocalJuris provides a structured workflow for analyzing multi-document case folders:

1. **Case File Inventory & Intake:** Catalogs text-based legal documents (`.md`, `.txt`, `.pdf`, `.docx`, `.csv`) in the local workspace and flags missing pages, unreadable scans, or incomplete records before analysis begins.
2. **Verbatim Fact & Claim Extraction:** Parses witness statements, pleadings, invoices, receipts, and transaction logs into structured records with timestamps, actors, monetary figures, and exact source citations.
3. **Evidence-Linked Chronology Construction:** Merges dates and events across multiple documents into a unified timeline, highlighting gaps, overlapping accounts, and undocumented intervals.
4. **Contradiction & Discrepancy Analysis:** Cross-checks statements against documentary evidence (e.g., witness testimony vs. dates, receipts, or prior filings) to surface internal inconsistencies and omissions.
5. **Cross-Examination & Audit Question Generation:** Drafts targeted, source-anchored questions tied to specific citations to minimize unsupported assertions.
6. **Mandatory Lawyer Review & Binder Export:** Organizes findings into structured Markdown/DOCX/PDF review packets with explicit verification checkpoints for counsel prior to use.

---

## Architecture & Distribution

LocalJuris is built as a lightweight, zero-backend workflow rather than a custom native runtime:

- **Agent Skill Package (`SKILL.md`):** A portable, self-contained instruction and template package compatible with Claude Code, Cursor, Copilot, and other `SKILL.md`-compliant agents (available via Agensi).
- **Web Interface Preview:** A lightweight browser showcase available at [localjuris.netlify.app](https://localjuris.netlify.app/).

---

## Quick Start (Agent Skill Usage)

1. Place case materials inside a dedicated local folder (e.g., `./case_files/`).
2. Install the `LocalJuris` skill package into your agent environment (`SKILL.md` at the skill root).
3. Invoke the workflow on your case directory to generate:
   - `01_evidence_inventory.md`
   - `02_master_chronology.md`
   - `03_contradiction_matrix.md`
   - `04_cross_exam_prep_binder.md` (marked *Draft — Requires Counsel Review*)

---

## Scope & Limitations

- **Scanned Documents & OCR:** LocalJuris processes machine-readable text and structured files directly. Scanned PDFs or image-based receipts/invoices require pre-extracted text or an OCR tool available in the user's local environment.
- **Environment-Dependent Privacy:** While LocalJuris does not require external cloud storage or a proprietary backend, prompts and file excerpts processed through cloud-hosted LLM APIs remain subject to the user's chosen model provider's data policies. Use local models or enterprise zero-data-retention endpoints for privileged matters.

---

## Disclaimer

LocalJuris is a software workflow tool, not a law firm, and does not provide legal advice. All extracted facts, chronologies, contradiction flags, and draft questions are decision-support materials that must be independently verified against original records by a qualified legal professional.
