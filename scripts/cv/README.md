# CV source

`cv.html` is the source of the public CVs in `public/documents/`. It prints to one A4 page per language with headless Chrome:

```sh
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=RafaelVera-CV-EN.pdf "file://$PWD/scripts/cv/cv.html?lang=en"
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=RafaelVera-CV-ES.pdf "file://$PWD/scripts/cv/cv.html?lang=es"
```

`EN_RafaelVera.pdf` is the CV URL of the previous site; keep it as a byte-identical copy of `RafaelVera-CV-EN.pdf` so old links still work.

Owner rules: no phone, e-mail or postal address; no consultancy client names; each CV stays on one page. After printing, compare `pdftotext` output with the previous version and check `pdfinfo` (no author or local paths).
