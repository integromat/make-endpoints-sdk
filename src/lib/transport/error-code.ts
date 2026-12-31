/**
 * The code of a failed `fetch`, as ` (ECONNREFUSED)`, or nothing. It's all that is safe to repeat of
 * such an error when a signed link is involved: its message and `cause` can quote the URL or the
 * reply.
 */
export const errorCodeSuffix = (error: unknown): string => {
	const code = (error as { cause?: { code?: unknown } } | undefined)?.cause?.code;
	return typeof code === 'string' && /^[A-Z0-9_]+$/.test(code) ? ` (${code})` : '';
};
