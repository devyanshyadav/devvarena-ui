import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import {
  BlockCatalog,
  ChartCatalog,
  ComponentCatalog,
  TemplateCatalog,
} from '@/components/docs/component-catalog';
import { ComponentInstall } from '@/components/docs/component-install';
import { ComponentSetup } from '@/components/docs/component-setup';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tabs,
    Tab,
    ComponentInstall,
    ComponentSetup,
    BlockCatalog,
    TemplateCatalog,
    ChartCatalog,
    ComponentCatalog,
    Accordion,
    Accordions,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
