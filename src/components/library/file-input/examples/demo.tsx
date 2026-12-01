'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/library/card';
import { DvFile } from '@/components/library/dv-icons';
import { DvCloudDrop } from '@/components/library/dv-illustrations';
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  formatFileSize,
} from '@/components/library/file-input';

function FileInputDemo() {
  return (
    <FileInput multiple className="max-w-md">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Upload attachments</CardTitle>
            <CardDescription>Drag and drop files, paste from clipboard, or browse.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3">
          <FileInputDropzone>
            <DvCloudDrop aria-hidden="true" className="w-20 text-muted-foreground" />
            <p className="font-medium">Drop files here</p>
            <p className="text-xs text-muted-foreground">PNG, JPG, or PDF up to 10 MB each.</p>
            <FileInputTrigger variant="tertiary" size="sm" className="mt-1">
              Browse files
            </FileInputTrigger>
          </FileInputDropzone>
          <FileInputList aria-label="Selected files">
            <FileInputItem>
              {({ file }) => (
                <>
                  <DvFile aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 truncate font-medium">{file.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatFileSize(file.size)}
                  </span>
                  <FileInputItemRemove />
                </>
              )}
            </FileInputItem>
          </FileInputList>
        </CardContent>
        <CardFooter>
          <span className="text-xs text-muted-foreground">Supports keyboard &amp; paste</span>
          <FileInputTrigger size="sm">Add more</FileInputTrigger>
        </CardFooter>
      </Card>
    </FileInput>
  );
}

export { FileInputDemo };
