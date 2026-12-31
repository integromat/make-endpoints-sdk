import { constants } from 'node:fs';
import { open, readFile, stat, unlink, writeFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

import type { Command } from 'commander';

import { downloadFile, getFile, uploadFile } from '../lib/files.ts';
import { SdkTransport } from '../lib/transport/sdk-transport.ts';

import type { GlobalOptions } from './commands.ts';
import { createMakeClient, exitWithError, parseTeamId } from './commands.ts';
import { formatOutput } from './output.ts';

/** MIME types of common extensions. `--mime-type` covers the rest. */
const MIME_TYPES: Record<string, string> = {
	'.csv': 'text/csv',
	'.doc': 'application/msword',
	'.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	'.gif': 'image/gif',
	'.html': 'text/html',
	'.jpeg': 'image/jpeg',
	'.jpg': 'image/jpeg',
	'.json': 'application/json',
	'.md': 'text/markdown',
	'.mp3': 'audio/mpeg',
	'.mp4': 'video/mp4',
	'.pdf': 'application/pdf',
	'.png': 'image/png',
	'.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
	'.svg': 'image/svg+xml',
	'.txt': 'text/plain',
	'.webp': 'image/webp',
	'.xls': 'application/vnd.ms-excel',
	'.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'.xml': 'application/xml',
	'.zip': 'application/zip',
};

const _mimeTypeOf = (path: string): string => {
	return MIME_TYPES[extname(path).toLowerCase()] ?? 'application/octet-stream';
};

/**
 * Throws if `--out` can't be created or written, before the file is asked for, as that's billed. An
 * existing file keeps its content, and one made for the check is removed at once, so a download
 * that fails leaves nothing behind.
 */
const _assertWritable = async (path: string): Promise<void> => {
	try {
		await (await open(path, 'wx')).close();
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
		// Opening and closing a named pipe would end what its reader gets.
		if ((await stat(path)).isFIFO()) return;
		// Without `O_TRUNC`. Fails for a directory and for a file that's read-only.
		await (await open(path, constants.O_WRONLY)).close();
		return;
	}
	await unlink(path);
};

/**
 * Registers `files upload`, `files get` and `files download`, the explicit calls that move file
 * bytes. Endpoint commands only take and print refs.
 */
export const registerFilesCommands = (program: Command): void => {
	const files = program
		.command('files')
		.description('Upload and download the files that endpoint inputs and outputs refer to')
		.helpGroup('Others:');
	const print = (data: unknown): void => {
		const { output } = program.opts<GlobalOptions>();
		process.stdout.write(`${formatOutput(data, output ?? 'json')}\n`);
	};

	files
		.command('upload')
		.description('Upload a file and print its ref (needs endpoint-files:write)')
		.argument('<path>', 'file to upload, under its own name')
		.requiredOption('--team-id <id>', 'Team that owns the file (required)')
		.option('--mime-type <type>', 'MIME type, guessed from the extension when omitted')
		.action(
			async (path: string, options: { teamId: string; mimeType?: string }, cmd: Command) => {
				try {
					const teamId = parseTeamId(options.teamId);
					const bytes = await readFile(path);
					const { make } = await createMakeClient(cmd);
					const ref = await uploadFile(
						{ transport: new SdkTransport(make), teamId },
						bytes,
						{ name: basename(path), mimeType: options.mimeType ?? _mimeTypeOf(path) },
					);
					print(ref);
				} catch (error) {
					exitWithError(error);
				}
			},
		);

	files
		.command('get')
		.description('Print the ref of a file (needs endpoint-files:read)')
		.argument('<id>', "the ref's id")
		.action(async (id: string, _options: unknown, cmd: Command) => {
			try {
				const { make } = await createMakeClient(cmd);
				print(await getFile(new SdkTransport(make), id));
			} catch (error) {
				exitWithError(error);
			}
		});

	files
		.command('download')
		.description('Save the bytes of a file (needs endpoint-files:read)')
		.argument('<id>', "the ref's id")
		.requiredOption('--out <file>', 'File to write, overwritten if it exists (required)')
		.action(async (id: string, options: { out: string }, cmd: Command) => {
			try {
				await _assertWritable(options.out);
				const { make } = await createMakeClient(cmd);
				const bytes = await downloadFile(new SdkTransport(make), { id });
				await writeFile(options.out, bytes);
				print({ id, out: options.out, size: bytes.byteLength });
			} catch (error) {
				exitWithError(error);
			}
		});
};
