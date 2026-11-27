'use client';

import { Badge } from '@/components/library/badge';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import { CloudUploadIcon, SparkleIcon } from '@/components/library/soft-icons';

function DialogDemo() {
  return (
    <Dialog closeOnOutsidePress={false}>
      <DialogTrigger variant="primary">
        <CloudUploadIcon aria-hidden="true" />
        Deploy to production
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="bg-none">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <SparkleIcon aria-hidden="true" className="size-4" />
            </span>
            <DialogTitle>Deploy project changes</DialogTitle>
          </div>
          <DialogDescription>
            You are about to promote release{' '}
            <code className="font-mono text-xs text-foreground">v2.4.0</code> to the edge network.
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="space-y-4">
          <div className="rounded-xl border border-border/80 bg-muted/40 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Target environment</span>
              <Badge variant="soft" size="sm">
                Production
              </Badge>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Artifact hash</span>
              <span className="font-mono text-[11px] text-foreground">sha256:9c41..b2e8</span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Regions affected</span>
              <span className="text-foreground">32 edge locations</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Traffic will automatically shift over a 90-second health-check canary window. Active
            sessions will finish uninterrupted.
          </p>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

export { DialogDemo };
