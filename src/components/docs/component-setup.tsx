import { ComponentInstall } from '@/components/docs/component-install';
import { ManualInstallFiles } from '@/components/docs/component-manual-install';
import { Separator } from '@/components/library/separator';
import { getRegistryCatalog } from '@/lib/registry/registry';

export async function ComponentSetup({ name }: { name: string }) {
  if (!getRegistryCatalog().items.some((entry) => entry.name === name)) {
    throw new Error(`Unknown registry component: ${name}`);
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
        <ManualInstallFiles name={name} />
      </section>
    </div>
  );
}
