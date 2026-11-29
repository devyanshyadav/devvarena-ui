import { type ReactNode, useId } from 'react';
import { ComponentDocsTabs } from '@/components/docs/component-docs-page';
import { CodeBlockCopyButton } from '@/components/library/code-block';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import { DvCode } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { TabsPanel } from '@/components/library/tabs';
import { PreviewFrame } from '@/components/preview/preview-frame';
import { siteUrl } from '@/lib/registry/registry';

export type PreviewExample = {
  id: string;
  title: string;
  description: string;
  preview: ReactNode;
  code: ReactNode;
};

export type PreviewProps = {
  name: string;
  examples: PreviewExample[];
  installation: ReactNode;
  children?: ReactNode;
};

export function ExamplePreview({ name, examples, installation, children }: PreviewProps) {
  const installId = useId();
  if (!examples.length) throw new Error(`${name} needs at least one preview example.`);
  if (new Set(examples.map((example) => example.id)).size !== examples.length) {
    throw new Error(`${name} preview example IDs must be unique.`);
  }

  const slug = name.toLowerCase().trim().replace(/\s+/g, '-');
  const installCommand = `npx shadcn@latest add ${new URL(`/api/r/${slug}`, siteUrl).toString()}`;

  const previewToc = examples.map(({ id, title }) => ({
    title,
    url: `#example-${id}`,
    depth: 2,
  }));

  return (
    <ComponentDocsTabs previewToc={previewToc}>
      <TabsPanel id="component-preview" value="preview" data-doc-view="preview" keepMounted>
        {examples.map((example) => (
          <section key={example.id} aria-labelledby={`example-${example.id}`} className="mb-6">
            <h2 id={`example-${example.id}`} className="mb-3">
              {example.title}
            </h2>
            <PreviewFrame
              title={example.title}
              usage={
                <Dialog modal={false} closeOnOutsidePress>
                  <DialogTrigger
                    size={'sm'}
                    variant="ghost"
                    aria-label={`Usage for ${example.title}`}
                  >
                    <DvCode aria-hidden="true" />
                    Usage
                  </DialogTrigger>
                  <DialogContent size="lg">
                    <DialogHeader>
                      <DialogTitle>{example.title} usage</DialogTitle>
                    </DialogHeader>
                    <DialogBody className="p-0 [&_figure]:m-0">{example.code}</DialogBody>
                    <DialogFooter>
                      <div className="flex w-full items-end gap-2">
                        <div className="relative grid w-full min-w-0 gap-2">
                          <Label htmlFor={`${installId}-${example.id}`} variant="floating">
                            Install
                          </Label>
                          <Input
                            id={`${installId}-${example.id}`}
                            size="sm"
                            readOnly
                            value={installCommand}
                            className="font-mono text-xs"
                            containerProps={{ className: 'm-0 min-w-0 flex-1' }}
                          />
                        </div>
                        <CodeBlockCopyButton code={installCommand} />
                      </div>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              }
            >
              {example.preview}
            </PreviewFrame>
          </section>
        ))}
      </TabsPanel>
      <TabsPanel id="component-info" value="info" data-doc-view="info" keepMounted>
        {children}
      </TabsPanel>
      <TabsPanel id="component-install" value="install" data-doc-view="install" keepMounted>
        <div id="component-setup">{installation}</div>
      </TabsPanel>
    </ComponentDocsTabs>
  );
}
