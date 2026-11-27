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

export function FileUploadDemo() {
  const titleId = useId();
  const descriptionId = useId();
  const hintId = useId();
  const [files, setFiles] = useState<FileUploadFile[]>([
    {
      id: 'design',
      name: 'Mobile app.fig',
      size: 13107200,
      status: 'uploading',
    },
    {
      id: 'library',
      name: 'Design system.sketch',
      size: 8450000,
      status: 'complete',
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
      onRemove={(id) => setFiles((current) => current.filter((file) => file.id !== id))}
    >
      <FileUploadHeader>
        <div className="min-w-0 flex-1">
          <FileUploadTitle id={titleId}>
            <FileUploadIcon />
            Upload project files
          </FileUploadTitle>
          <FileUploadDescription id={descriptionId}>
            Add design files, references, and project assets.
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
