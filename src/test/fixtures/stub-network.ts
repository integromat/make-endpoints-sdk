import { vi } from 'vitest';

const realFetch = fetch;

/**
 * Stubs the network, so that the mock sees every request that would leave the process. `data:` URLs
 * don't: `download` asks `Make.fetch` for one before it asks for the file.
 */
export const stubNetwork = (fetchMock: typeof fetch): void => {
	vi.stubGlobal('fetch', ((input, init) => {
		return String(input).startsWith('data:') ? realFetch(input, init) : fetchMock(input, init);
	}) satisfies typeof fetch);
};
