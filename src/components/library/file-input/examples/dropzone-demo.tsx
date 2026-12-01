'use client';

import { DvFile, DvUpload } from '@/components/library/dv-icons';
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  formatFileSize,
} from '@/components/library/file-input';

function FileInputDropzoneDemo() {
  return (
    <FileInput multiple className="w-full h-full relative">
      <FileInputDropzone className="border-transparent bg-transparent py-6 hover:border-transparent hover:bg-transparent data-dragging:border-dashed data-dragging:border-primary data-dragging:bg-primary/5">
        <div className="flex items-center gap-3">
          <DvUpload aria-hidden="true" className="size-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Drag files anywhere here</span>
        </div>
      </FileInputDropzone>
      <FileInputList className={" absolute bottom-0 right-0 mx-auto"} aria-label="Selected files">
        <FileInputItem>
          {({ file }) => (
            <>
              <DvFile aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {formatFileSize(file.size)}
              </span>
              <FileInputItemRemove />
            </>
          )}
        </FileInputItem>
      </FileInputList>
    </FileInput>
  );
}

export { FileInputDropzoneDemo };
