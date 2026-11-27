'use client';

import { useId, useState } from 'react';

import {
  FileUpload,
  FileUploadBody,
  FileUploadDescription,
  FileUploadDropzone,
  FileUploadError,
  type FileUploadFile,
  FileUploadFooter,
  FileUploadGraphic,
  FileUploadHeader,
  FileUploadHint,
  FileUploadIcon,
  FileUploadItem,
  FileUploadItemActions,
  FileUploadItemContent,
  FileUploadItemName,
  FileUploadItemPreview,
  FileUploadItemSize,
  FileUploadItemStatus,
  FileUploadList,
  FileUploadPrompt,
  FileUploadRemove,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/components/library/file-upload';

import { UploadFilesIllustration } from '@/components/library/soft-illustrations';

import type { StandardControlSize } from '@/lib/surface-inset';

function FileUploadSingleDemo({ size }: { size?: StandardControlSize }) {
  const titleId = useId();
  const descriptionId = useId();
  const hintId = useId();
  const [files, setFiles] = useState<FileUploadFile[]>([]);
  return (
    <FileUpload
      size={size}
      aria-labelledby={titleId}
      className="max-w-sm"
      accept=".pdf"
      multiple={false}
      maxSize={5 * 1024 * 1024}
      files={files}
      onFilesAdded={(added) =>
        setFiles(
          added.map((file) => ({
            id: crypto.randomUUID(),
            source: file,
            name: file.name,
            type: file.type,
            size: file.size,
            status: 'queued',
          })),
        )
      }
      onRemove={() => setFiles([])}
    >
      <FileUploadHeader>
        <div className="min-w-0 flex-1">
          <FileUploadTitle id={titleId}>
            <FileUploadIcon />
            Attach your portfolio
          </FileUploadTitle>
          <FileUploadDescription id={descriptionId}>Choose a PDF up to 5 MB.</FileUploadDescription>
        </div>
      </FileUploadHeader>
      <FileUploadBody>
        <FileUploadDropzone>
          <FileUploadTrigger aria-describedby={`${descriptionId} ${hintId}`}>
            <FileUploadGraphic>
              <UploadFilesIllustration />
            </FileUploadGraphic>
            <FileUploadPrompt />
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadHint id={hintId} />
        <FileUploadList aria-labelledby={titleId}>
          {files.map((file) => (
            <FileUploadItem key={file.id} file={file}>
              <FileUploadItemPreview />
              <FileUploadItemContent>
                <FileUploadItemName />
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                  <FileUploadItemSize />
                  <FileUploadItemStatus />
                </div>
              </FileUploadItemContent>
              <FileUploadItemActions>
                <FileUploadRemove />
              </FileUploadItemActions>
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUploadBody>
      <FileUploadFooter>
        <FileUploadError />
      </FileUploadFooter>
    </FileUpload>
  );
}

export { FileUploadSingleDemo };
