export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GoogleSearchInput {
	/** 검색어입니다. 여러 단어는 공백으로 구분합니다. 500자를 넘는 부분은 잘라서 검색합니다. 예: `apick 주소 검색 API` */
	keyword: string;
	/** 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 1페이지는 1~10번째, 2페이지는 11~20번째 결과입니다. */
	page?: number;
}
/** 구글 검색 */
export function googleSearch(input: GoogleSearchInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	googleSearch(input: GoogleSearchInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof googleSearch;
export default main;
