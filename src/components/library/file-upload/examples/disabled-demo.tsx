'use client';

import { useId } from 'react';

import {
  FileUpload,
  FileUploadBody,
  FileUploadDescription,
  FileUploadDropzone,
  FileUploadError,
  FileUploadFooter,
  FileUploadGraphic,
  FileUploadHeader,
  FileUploadHint,
  FileUploadIcon,
  FileUploadPrompt,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/components/library/file-upload';

import { UploadFilesIllustration } from '@/components/library/soft-illustrations';

export function FileUploadDisabledDemo() {
  const titleId = useId();
  const descriptionId = useId();
  const hintId = useId();
  return (
    <FileUpload aria-labelledby={titleId} disabled onFilesAdded={() => {}}>
      <FileUploadHeader>
        <div className="min-w-0 flex-1">
          <FileUploadTitle id={titleId}>
            <FileUploadIcon />
            Uploads are paused
          </FileUploadTitle>
          <FileUploadDescription id={descriptionId}>
            Selection and file actions are unavailable.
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
      </FileUploadBody>
      <FileUploadFooter>
        <FileUploadError />
      </FileUploadFooter>
    </FileUpload>
  );
}
