// Source: references/plugin/upload.md
import { upload, download, HttpMethod } from '@tauri-apps/plugin-upload';
import { appDataDir, join } from '@tauri-apps/api/path';

const filePath = await join(await appDataDir(), 'file.txt');

const response = await upload(
  'https://example.com/file-upload',
  '/path/to/my/file.txt',
  ({ progressTotal, total }) =>
    console.log(`Uploaded ${progressTotal} of ${total} bytes`), // a callback that will be called with the upload progress
  new Map([['Content-Type', 'text/plain']]) // optional headers to send with the request
);

await upload(
  'https://example.com/file-upload',
  '/path/to/my/file.txt',
  undefined, // no progress callback
  new Map([['Content-Type', 'text/plain']]),
  HttpMethod.Put
);

await download(
  'https://example.com/file-download-link',
  '/path/to/save/my/file.txt',
  ({ progressTotal, total }) =>
    console.log(`Downloaded ${progressTotal} of ${total} bytes`), // a callback that will be called with the download progress
  new Map([['Authorization', 'Bearer <token>']]) // optional headers to send with the request
);

await download(
  'https://example.com/export',
  '/path/to/save/report.csv',
  undefined, // no progress callback
  new Map([['Content-Type', 'application/json']]),
  JSON.stringify({ format: 'csv' })
);
