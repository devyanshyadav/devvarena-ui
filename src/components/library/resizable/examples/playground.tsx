'use client';

import { Terminal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from '@/components/library/resizable';
import { Tabs, TabsList, TabsTab, TabsTabLabel } from '@/components/library/tabs';
import { cn } from '@/lib/utils';

type FileTab = 'html' | 'css' | 'js';

function ResizablePlaygroundDemo() {
  const [activeTab, setActiveTab] = useState<FileTab>('html');
  const [narrowEditor, setNarrowEditor] = useState(false);
  const [previewWidth, setPreviewWidth] = useState(0);
  const editorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const editorEl = editorRef.current;
    const previewEl = previewRef.current;
    if (!editorEl && !previewEl) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === editorEl) {
          setNarrowEditor(entry.contentRect.width < 220);
        } else if (entry.target === previewEl) {
          setPreviewWidth(Math.round(entry.contentRect.width));
        }
      }
    });

    if (editorEl) observer.observe(editorEl);
    if (previewEl) observer.observe(previewEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-80 w-full max-w-3xl">
      <Resizable className="rounded-none border-0 bg-transparent shadow-none">
        {/* Left card panel with adaptive horizontal -> vertical tab rail */}
        <ResizablePanel id="editor" defaultSize="38%" minSize="20%" maxSize="58%" className="pe-2">
          <div
            ref={editorRef}
            className={cn(
              'flex h-full min-h-0 overflow-hidden rounded-lg border border-border bg-card shadow-xs',
              narrowEditor ? 'flex-row' : 'flex-col',
            )}
          >
            <div
              className={cn(
                'flex shrink-0 border-border bg-muted/30 p-1.5',
                narrowEditor ? 'border-e' : 'border-b',
              )}
            >
              <Tabs
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as FileTab)}
                orientation={narrowEditor ? 'vertical' : 'horizontal'}
              >
                <TabsList size="xs" variant="pill">
                  <TabsTab value="html">
                    <TabsTabLabel>HTML</TabsTabLabel>
                  </TabsTab>
                  <TabsTab value="css">
                    <TabsTabLabel>CSS</TabsTabLabel>
                  </TabsTab>
                  <TabsTab value="js">
                    <TabsTabLabel>JS</TabsTabLabel>
                  </TabsTab>
                </TabsList>
              </Tabs>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center p-4 text-xs text-muted-foreground">
              <span className="font-mono uppercase">{activeTab}</span>
            </div>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle aria-label="Resize left panel" />

        {/* Right nested vertical split of two independent rounded cards */}
        <ResizablePanel id="stage" minSize="40%" className="ps-2">
          <Resizable
            orientation="vertical"
            className="rounded-none border-0 bg-transparent shadow-none"
          >
            <ResizablePanel id="preview" defaultSize="62%" minSize="30%" className="pb-2">
              <div
                ref={previewRef}
                className="flex h-full min-h-0 flex-col rounded-lg border border-border bg-card p-3 shadow-xs"
              >
                <span className="text-center text-xs tabular-nums text-muted-foreground">
                  {previewWidth ? `${previewWidth}px` : 'Preview'}
                </span>
              </div>
            </ResizablePanel>

            <ResizableHandle withHandle aria-label="Resize preview and console" />

            <ResizablePanel
              id="console"
              defaultSize="38%"
              minSize="22%"
              collapsible
              collapsedSize="0%"
              className="pt-2 data-collapsed:pt-0"
            >
              {({ collapsed }) =>
                !collapsed ? (
                  <div className="flex h-full min-h-0 flex-col rounded-lg border border-border bg-card p-3 shadow-xs">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <Terminal className="size-3.5 text-primary" />
                      <span>Console</span>
                    </div>
                  </div>
                ) : null
              }
            </ResizablePanel>
          </Resizable>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}

export { ResizablePlaygroundDemo };
