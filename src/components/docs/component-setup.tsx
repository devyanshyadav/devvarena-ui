import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Fragment } from 'react';
import { ComponentInstall } from '@/components/docs/component-install';
import { Separator } from '@/components/library/separator';
import { getRegistryCatalog, getRegistryItem } from '@/lib/registry/registry';

function codeLang(path: string) {
  if (path.endsWith('.css')) return 'css';
  if (path.endsWith('.json')) return 'json';
  if (path.endsWith('.ts') && !path.endsWith('.tsx')) return 'ts';
  return 'tsx';
}

export async function ComponentSetup({ name }: { name: string }) {
  if (!getRegistryCatalog().items.some((entry) => entry.name === name)) {
    throw new Error(`Unknown registry component: ${name}`);
  }
  const item = await getRegistryItem(name);
  if (!item) throw new Error(`Unknown registry component: ${name}`);
  if (!item.files.length) {
    throw new Error(`Registry item "${name}" has no install files. Run registry:sync --deps.`);
  }

  return (
    <div className="component-setup">
      <section className="component-install-section" aria-labelledby={`install-${name}`}>
        <h3 id={`install-${name}`} className="component-install-title">
          CLI installation
        </h3>
        <ComponentInstall name={name} />
      </section>
      <Separator decorative={false} className="component-install-divider" />
      <section className="component-install-section pb-8">
        <Accordions className="rounded-xl border-border bg-card text-card-foreground shadow-none">
          <Accordion
            title="Manual installation"
            className="component-install-accordion"
            id={`install-manual-${name}`}
          >
            <div className="component-install-manual-files">
              {item.files.map((file, index) => (
                <Fragment key={file.path}>
                  {index > 0 ? (
                    <Separator decorative={false} className="component-install-divider" />
                  ) : null}
                  <ServerCodeBlock
                    engine="oniguruma"
                    lang={codeLang(file.path)}
                    codeblock={{ title: file.target ?? file.path }}
                    code={file.content}
                  />
                </Fragment>
              ))}
            </div>
          </Accordion>
        </Accordions>
      </section>
    </div>
  );
}
