'use client';

import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsPage, type DocsPageProps } from 'fumadocs-ui/layouts/spacious/page';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { Tabs, TabsList, TabsTab } from '@/components/library/tabs';
import { cn } from '@/lib/utils';

const UpdateComponentToc = createContext<
  ((view: string, previewToc: TOCItemType[]) => void) | null
>(null);

const installToc: TOCItemType[] = [{ title: 'Installation', url: '#component-setup', depth: 2 }];

export function ComponentDocsPage({ toc: infoToc, ...props }: DocsPageProps) {
  const [toc, setToc] = useState<TOCItemType[]>(infoToc ?? []);
  const updateToc = useCallback(
    (view: string, previewToc: TOCItemType[]) => {
      setToc(view === 'preview' ? previewToc : view === 'install' ? installToc : (infoToc ?? []));
    },
    [infoToc],
  );
  const showToc = toc.length > 0;

  return (
    <UpdateComponentToc value={updateToc}>
      <DocsPage
        {...props}
        toc={toc}
        className={cn('layout:[--fd-page-width:100%]', props.className)}
        tableOfContent={{
          enabled: !props.full,
          style: 'clerk',
          container: { className: 'ps-4 *:min-w-0 layout:[--fd-toc-width:11rem]' },
        }}
        tableOfContentPopover={{ enabled: showToc }}
      />
    </UpdateComponentToc>
  );
}

export function ComponentDocsTabs({
  previewToc,
  children,
}: {
  previewToc: TOCItemType[];
  children: ReactNode;
}) {
  const [view, setView] = useState('preview');
  const updateToc = useContext(UpdateComponentToc);

  useLayoutEffect(() => {
    updateToc?.(view, previewToc);
  }, [previewToc, updateToc, view]);

  useEffect(() => {
    function selectFromHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      const next = target?.closest<HTMLElement>('[data-doc-view]')?.dataset.docView;
      if (!target || !next) return;
      setView(next);
      requestAnimationFrame(() => target.scrollIntoView({ block: 'nearest' }));
    }

    selectFromHash();
    window.addEventListener('hashchange', selectFromHash);
    return () => window.removeEventListener('hashchange', selectFromHash);
  }, []);

  return (
    <Tabs
      value={view}
      onValueChange={(next) => {
        if (next === null) return;
        setView(next);
        window.history.replaceState(window.history.state, '', `#component-${next}`);
      }}
    >
      <TabsList variant="underline" aria-label="Component documentation" className="w-fit">
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="info">Info</TabsTab>
        <TabsTab value="install">Install</TabsTab>
      </TabsList>
      {children}
    </Tabs>
  );
}
