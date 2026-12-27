# UCSC/UC-paid licenses for students (checked 2026-12-26)

Data file: `ucsc_licenses.json` (21 entries, all type "fees"; validated with json.load).
Sources: its.ucsc.edu software and service pages, guides.library.ucsc.edu, careers.ucsc.edu/digital-resources, overleaf.com/edu/ucsantacruz, cdlib.org.
Caveat: ITS step-by-step KB articles on slughub.ucsc.edu load by script and could not be read, so several entries are "partial" (steps point to the KB number). Some WebFetch results were cached copies (dates 2026-10 to 2026-12).

## Key findings
- Free for students: Adobe CC, Microsoft 365 (5+5+5 devices, 10 GB OneDrive), Canva premium (staff pay $125/yr), MATLAB (incl. online), SPSS (new code each Jan 1), ArcGIS, JMP (1 yr per registration), SAS, Zoom (300 participants), Google Workspace (20 GB Drive), Qualtrics, Overleaf premium, O'Reilly, library streaming (Kanopy/Swank/AVON), NYT/WSJ full text via ProQuest, Xfinity On Campus + HBO Max (on-campus residents), laptop kiosks, Nautilus GPU cluster, Big Interview, GoinGlobal, FOCUS 2.
- Most ITS pages give only an annual license renewal date, not when a student's access ends after leaving.

## Excluded / could not verify
- Gemini and NotebookLM (UCSC): ITS says access limited to faculty and staff as of July 1, 2026.
- Mathematica, Maple, GraphPad Prism, BioRender, Parallels, Autodesk via ITS: ITS lists faculty/staff only (Autodesk Education individual plan is already in dev_ai_cloud.json).
- LinkedIn Learning: SHR pages (modified 2026) show a UCSC SSO login but don't say students are eligible; ITS student-access news is from 2021 ("through 2021-22"). Not confirmed for students.
- Personal NYT, WSJ, Washington Post, LA Times, FT passes via UCSC: no official UCSC page found. SUA NYT partnership page now redirects; only a 2023 student-newspaper article mentions it. Library A-Z list blocks automated reading.
- Zotero: free software; UCSC does not state any paid storage plan.
- Language-learning and test-prep databases: none found on readable UCSC pages (A-Z list blocked).
- Coursera for UCSC: already in shopping_travel_career.json.
- Google account rules after graduation (KB0020925/KB0020926): not readable.
