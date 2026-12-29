# AI Passport · 0.2 Preview

**[Download AI-Passport-0.2.html · 다운로드](https://github.com/koreboy/ai-passport/releases/download/v0.2.0/AI-Passport-0.2.html)**　·　[Release & checksum](https://github.com/koreboy/ai-passport/releases/tag/v0.2.0)

Save the file and open it in your browser. HTML 파일을 저장한 뒤 브라우저에서 열어 주세요.

**Bring selected notes into your next AI chat.** Collect preferences, goals, background and constraints. Review exactly what will leave your clipboard or be saved as a file. No account, API key or Python installation required for the desktop browser edition.

[한국어 안내](#한국어-안내) · [Open the source file](index.html) · [Release checks](RELEASE.md)

## Try it

Download the HTML file above and open the saved file in a recent desktop browser. English and 한국어 are available at the top right. The default follows your browser language with English as the fallback.

1. Choose **Try sample**. Two notes are included. The fictional email is unchecked.
2. Include the third note. Verify that the output shows `[REDACTED]`. The original remains visible in the editor.
3. Pick **Prompt**, **Markdown** or **JSON**. Review the entire result, tick the approval box and copy or save. Edits and format or language changes reset approval.
4. Paste the prompt into another chat yourself. This tool cannot change a provider's memory automatically.

## Supported imports

| Format | Behavior |
| --- | --- |
| TXT / MD | Blank lines separate notes |
| JSON notes | Read string fields named preference, goal, context or constraint |
| Passport JSON | Restore the exported items, all unchecked |
| Chat JSON | Read user text from messages with role and content, or mapping nodes with message.author.role and message.content.parts |

```json
{"preference":"Use short paragraphs.","goal":"Prepare a weekend demo."}
```

Imports replace the list. Matching text within a category is deduplicated. Mapping exports can include alternative branches. Review each item. Only plain user text is extracted from supported chat structures. ZIP archives, screenshots and attachments are unsupported. Limit 12 MiB UTF-8, 500 notes and 6,000 characters per note.

## Privacy

- Processing stays in the page. Only the language preference is stored where supported. Close or refresh to discard the working list. Downloads and clipboard contents remain outside the app.
- Pattern matching can miss sensitive content or mask harmless numbers. Review names, identifiers, business details and instructions inside pasted text. Never share credentials. Treat copied text as untrusted input.
- Exported files are plain text. With masking on, JSON also contains masked values and cannot restore the hidden text.

## 한국어 안내

HTML을 내려받아 브라우저에서 열고 오른쪽 위에서 한국어를 선택하세요. **예시 보기 → 포함 항목 선택 → 가리기 결과 검토 → 확인 체크 → 복사** 순으로 체험합니다. 가져온 메모는 기본적으로 선택되지 않습니다. 대화 기록 전체를 공유하지 말고 필요한 항목만 직접 확인하세요. JSON으로 저장하면 선택한 결과를 다시 불러올 수 있습니다.

## Development

Use `node --test test.mjs` with Node 22+ for offline logic tests. The optional legacy CLI extracts preference and goal only. Run `python app.py sample.json` and `python -m unittest` with Python 3.10+.
