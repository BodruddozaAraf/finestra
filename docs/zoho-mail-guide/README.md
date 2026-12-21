# Email guide (PDF for the client)

`finestra-email-guide.pdf` is the plain-language Zoho Mail guide for the
client: signing in, reading and replying, sending from info@, support@ or
legal@, signatures, search and spam. Same look as `../editor-guide/`.

- `guide.html` is the source. The mail windows are drawn in HTML rather than
  screenshots, so the private mailbox never appears in the file.

Rebuild the PDF after editing (Chrome; the output path must be absolute):

```bash
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="E:\\Projects\\Finestra\\docs\\zoho-mail-guide\\finestra-email-guide.pdf" "file:///E:/Projects/Finestra/docs/zoho-mail-guide/guide.html"
```
