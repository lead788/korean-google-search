# korean-google-search — 구글 검색 결과 조회 (Google search results API)

[![npm](https://img.shields.io/npm/v/korean-google-search.svg)](https://www.npmjs.com/package/korean-google-search) [![license](https://img.shields.io/npm/l/korean-google-search.svg)](LICENSE)

**키워드의 구글 검색 결과를 JSON 으로 받는 Node.js 라이브러리.** Get Google search results as JSON by keyword.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-google-search
```

```js
const { googleSearch } = require('korean-google-search');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await googleSearch({ keyword: 'sample-keyword' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-google-search)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await googleSearch({ keyword: 'sample-keyword' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `googleSearch()` | 구글 검색 | 20P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `googleSearch(input, options?)` — 구글 검색

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 필수 | 검색어입니다. 여러 단어는 공백으로 구분합니다. 500자를 넘는 부분은 잘라서 검색합니다. 예: `apick 주소 검색 API` |
| `page` | integer | 선택 | 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 1페이지는 1~10번째, 2페이지는 11~20번째 결과입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**페이지는 어떻게 넘기나요?**

page 값을 올려서 다음 결과를 받습니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-url-to-markdown | [npm](https://www.npmjs.com/package/korean-url-to-markdown) | [GitHub](https://github.com/lead788/korean-url-to-markdown) |

## 링크

- [개발가이드](https://apick.app/dev_guide/google_search?utm_source=github&utm_medium=lib&utm_campaign=korean-google-search)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-google-search)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
