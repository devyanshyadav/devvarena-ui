import type { ReactNode } from 'react';

/** Visual classification only; never use this to validate file safety or contents. */
const fileExtensionGroups = {
  image: 'jpg jpeg jfif png gif webp avif heic heif bmp tif tiff ico svg raw cr2 nef dng',
  video: 'mp4 m4v mov webm mkv avi wmv flv mpg mpeg 3gp ogv ts mts m2ts',
  audio: 'mp3 wav ogg oga opus aac m4a flac aiff aif wma mid midi amr',
  pdf: 'pdf',
  document: 'doc docx odt rtf pages epub mobi azw azw3',
  text: 'txt md markdown rst log tex',
  spreadsheet: 'xls xlsx xlsm xlsb csv tsv ods numbers',
  presentation: 'ppt pptx pps ppsx odp key',
  archive: 'zip rar 7z tar gz gzip bz2 xz zst tgz cab iso dmg',
  code: 'js jsx ts tsx mjs cjs html htm css scss sass less json jsonc xml yaml yml toml ini env py ipynb java kt kts c h cpp hpp cs go rs rb php swift sh bash zsh ps1 bat vue svelte graphql gql wasm',
  design: 'fig sketch xd psd psb ai eps indd afdesign afphoto afpub xcf procreate',
  font: 'ttf otf woff woff2 eot',
  model: 'obj fbx gltf glb stl blend 3ds dae usdz step stp dwg dxf',
  database: 'sql sqlite sqlite3 db mdb accdb parquet arrow',
  executable: 'exe msi app apk aab deb rpm pkg bin dll so dylib',
} as const;

type FileType = keyof typeof fileExtensionGroups | 'file';

const extensionTypes = new Map<string, FileType>(
  Object.entries(fileExtensionGroups).flatMap(([type, names]) =>
    names.split(' ').map((name) => [name, type as FileType] as const),
  ),
);

const mimeTypes: Record<string, FileType> = {
  'application/pdf': 'pdf',
  'application/msword': 'document',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'document',
  'application/vnd.oasis.opendocument.text': 'document',
  'application/vnd.ms-excel': 'spreadsheet',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'spreadsheet',
  'text/csv': 'spreadsheet',
  'application/vnd.ms-powerpoint': 'presentation',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'presentation',
  'application/zip': 'archive',
  'application/x-7z-compressed': 'archive',
  'application/gzip': 'archive',
  'application/json': 'code',
  'application/xml': 'code',
  'text/html': 'code',
  'text/css': 'code',
};

function getFileType(name: string, mimeType = ''): FileType {
  const extension = name.includes('.') ? name.split('.').pop()?.toLowerCase() : undefined;
  const known = extension ? extensionTypes.get(extension) : undefined;
  if (known) return known;
  const mime = mimeType.split(';', 1)[0].trim().toLowerCase();
  if (mimeTypes[mime]) return mimeTypes[mime];
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('video/')) return 'video';
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('font/')) return 'font';
  if (mime.startsWith('text/')) return 'text';
  return 'file';
}

type FileUploadFile = {
  id: string;
  source?: File;
  name: string;
  /** Optional MIME type, used when the filename extension is unknown. */
  type?: string;
  size: number;
  status: 'queued' | 'uploading' | 'complete' | 'error';
  error?: string;
  icon?: ReactNode;
};

type FileUploadRejection = {
  file: File;
  reason: 'type' | 'size' | 'count' | 'duplicate';
};

const EMPTY_FILES: readonly FileUploadFile[] = [];

const uploadBadgeStatus = {
  queued: 'warning',
  uploading: 'progress',
  complete: 'success',
  error: 'error',
} as const;

const defaultLabels = {
  drop: 'Drop files here',
  browse: 'or browse files',
  drag: 'Release to add your files',
  disabled: 'File selection unavailable',
  queued: 'Ready to upload',
  uploading: 'Uploading',
  complete: 'Completed',
  error: 'Upload failed',
  remove: 'Remove',
  cancel: 'Cancel upload',
  close: 'Close file upload',
  retry: 'Retry',
  typeError: 'Some files have an unsupported format.',
  sizeError: 'Some files exceed the size limit.',
  countError: 'The file limit has been reached.',
  duplicateError: 'Some files are already in the list.',
};

const rejectionReasons: Record<string, FileUploadRejection['reason']> = {
  'file-type': 'type',
  'file-too-large': 'size',
  'file-too-small': 'size',
  'too-many-files': 'count',
  duplicate: 'duplicate',
};

export type { FileType, FileUploadFile, FileUploadRejection };
export { defaultLabels, EMPTY_FILES, getFileType, rejectionReasons, uploadBadgeStatus };
