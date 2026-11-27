'use client';

import { DvMoon, DvSun } from '@/components/library/dv-icons';
import { Switch, SwitchThumb } from '@/components/library/switch';

const day = <DvSun aria-hidden="true" className="size-3" />;
const night = <DvMoon aria-hidden="true" className="size-3" />;

function SwitchRenderingDemo({ defaultChecked = false }: { defaultChecked?: boolean } = {}) {
  return (
    <Switch aria-label="Dark mode" size="lg" defaultChecked={defaultChecked}>
      <SwitchThumb
        className="grid place-items-center"
        render={(props, state) => <span {...props}>{state.checked ? night : day}</span>}
      />
    </Switch>
  );
}

export { SwitchRenderingDemo };
