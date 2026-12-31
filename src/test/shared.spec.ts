import { describe, expect, it } from 'vitest';

import type { MakeFileInput, MakeFileRef } from '../index.ts';
import type { JSONValue } from '../lib/shared.ts';

const ref: MakeFileRef = {
	id: 'file-1',
	name: 'invoice.pdf',
	mimeType: 'application/pdf',
	size: 1024,
};

describe('file types', () => {
	it('takes a file input as a whole ref or by its id alone', () => {
		// Compile-time checks, run by `npm run type-check`.
		const inputs: MakeFileInput[] = [{ id: ref.id }, ref];
		// Generated methods pass their input on as `JSONValue`, and outputs get passed back in.
		const values: JSONValue[] = [...inputs, ref];
		// @ts-expect-error a file input needs its `id`
		const withoutId: MakeFileInput = { name: ref.name };

		expect([...values, withoutId]).toHaveLength(4);
	});
});
