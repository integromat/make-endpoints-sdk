import { inspect } from 'node:util';

import { expect } from 'vitest';

/** A link signed like S3's, with obviously fake values and a path no message would hold by itself. */
export const signedLink = (origin: string): string => {
	return `${origin}/signed-object-path?X-Amz-Credential=fake-credential&X-Amz-Security-Token=fake-token&X-Amz-Signature=fake-sig`;
};

const LINK_PARTS = ['signed-object-path', 'X-Amz-', 'fake-credential', 'fake-token', 'fake-sig'];

/**
 * Fails when any part of a signed link shows in a text, or anywhere on an error: `cause` chains,
 * stacks and hidden properties included.
 */
export const expectNoLink = (value: unknown): void => {
	const shown =
		typeof value === 'string'
			? value
			: inspect(value, {
					depth: Infinity,
					showHidden: true,
					breakLength: Infinity,
					maxStringLength: Infinity,
				});
	for (const part of LINK_PARTS) expect(shown).not.toContain(part);
};
