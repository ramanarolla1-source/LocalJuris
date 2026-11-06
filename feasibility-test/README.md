## LocalJuris Feasibility Test 01 — Browser Document Extraction

Purpose: test native/selectable text extraction from small PDF and DOCX files in the browser.

Scope: PDF text extraction with page grouping; DOCX text and paragraph extraction; file size, character count, processing time and SHA-256 digest. No matter storage, OCR, translation, or case intelligence.

### Privacy and network boundary
The selected file is read using browser file APIs and passed to in-browser PDF.js or Mammoth. This harness has no upload endpoint and contains no request that sends the selected file or extracted text. Libraries and the PDF worker are loaded from cdnjs, so internet access is required to load the test. Use only synthetic or public non-confidential documents. This is not yet an offline test.

### How to run
1. Serve this folder as static files over HTTPS or localhost.
2. Open index.html in current Chrome or Edge.
3. Select one searchable PDF of 5–10 pages and click Extract text locally.
4. Compare extracted text and page boundaries with the source.
5. Repeat with a DOCX of about five pages.
6. Record browser/version, OS, format, page count, file size, processing time, character count, missing/duplicated/misordered text, page-reference accuracy, responsiveness, errors and pass/partial/fail.

### Initial acceptance criteria
Both formats extract without crash; PDF page count matches and page labels are present; extracted text is materially complete and legible; DOCX paragraphs are present; time is recorded; no document content is transmitted; no claim is made about OCR, translation, storage or large-document performance.

### Known limitations
Image-only scanned PDFs produce no text. PDF reading order can vary in columns, tables and forms. DOCX printed page numbers are not reliably available. Extraction is not legal verification: check names, dates, amounts, case numbers and statutory references against the original. SHA-256 is a file fingerprint, not a security certification. This prototype does not persist files or extracted text after closing the page.
