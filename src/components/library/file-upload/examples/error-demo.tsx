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
  FileUploadRetry,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/components/library/file-upload';

import { UploadFilesIllustration } from '@/components/library/soft-illustrations';

export function FileUploadErrorDemo() {
  const titleId = useId();
  const descriptionId = useId();
  const hintId = useId();
  const [files, setFiles] = useState<FileUploadFile[]>([
    {
      id: 'reference',
      name: 'Project reference.pdf',
      size: 2048000,
      status: 'error',
      error: 'Connection interrupted',
    },
  ]);
  return (
    <FileUpload
      aria-labelledby={titleId}
      files={files}
      onFilesAdded={(added) =>
        setFiles((current) => [
          ...current,
          ...added.map((file) => ({
            id: crypto.randomUUID(),
            source: file,
            name: file.name,
            type: file.type,
            size: file.size,
            status: 'queued' as const,
          })),
        ])
      }
      onRetry={(id) =>
        setFiles((current) =>
          current.map((file) =>
            file.id === id ? { ...file, status: 'queued', error: undefined } : file,
          ),
        )
      }
      onRemove={(id) => setFiles((current) => current.filter((file) => file.id !== id))}
    >
      <FileUploadHeader>
        <div className="min-w-0 flex-1">
          <FileUploadTitle id={titleId}>
            <FileUploadIcon />
            Review your uploads
          </FileUploadTitle>
          <FileUploadDescription id={descriptionId}>
            This example demonstrates an upload failure, not an active request.
          </FileUploadDescription>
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
                <FileUploadRetry />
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
