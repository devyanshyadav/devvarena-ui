'use client';

import { type AgentComponent, createAgent, registerTools } from '@ui-sdk/react/agent';
import { elementOf } from '@ui-sdk/react/observe';

type PreviewAgent = ReturnType<typeof createAgent>;

let instance: PreviewAgent | null = null;

/** Shared client-side UI SDK agent initialized once so it tracks mounted preview components. */
export function getPreviewAgent(): PreviewAgent {
  if (!instance) {
    instance = createAgent({
      allow: (step) => (step.confirm ? window.confirm(step.confirm) : true),
    });
    if (typeof window !== 'undefined') {
      registerTools(instance, { allow: () => true });
    }
  }
  return instance;
}

// Initialize immediately on the client so components mounted during initial render are tracked.
if (typeof window !== 'undefined') {
  getPreviewAgent();
}

const OPEN_OVERLAY_SELECTOR = '[popover]:popover-open, [role="dialog"], [role="alertdialog"]';

/** Returns live UI SDK components mounted inside `container` plus any active portaled overlays. */
export function snapshotWithin(container: HTMLElement | null): AgentComponent[] {
  if (!container || typeof document === 'undefined') return [];
  return getPreviewAgent()
    .snapshot()
    .filter((item) => {
      if (item.offPage || item.component === 'more') return false;
      const el = elementOf(item.ref);
      if (!el) return false;
      const ownerStage = el.closest('[data-preview-stage]');
      if (ownerStage) return ownerStage.id === container.id;
      return Boolean(!el.closest('[data-agent-hidden]') && el.closest(OPEN_OVERLAY_SELECTOR));
    });
}
