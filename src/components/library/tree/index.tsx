'use client';

import {
  Tree as SDKTree,
  TreeItemCheckbox as SDKTreeItemCheckbox,
  TreeItemIndicator as SDKTreeItemIndicator,
  TreeItemLabel as SDKTreeItemLabel,
  type TreeProps as SDKTreeProps,
  TreeGroup,
  TreeItem,
  type TreeItemData,
  type TreeMode,
  treeFromPaths,
} from '@ui-sdk/react/tree';
import { cva } from 'class-variance-authority';
import { ChevronRight } from 'lucide-react';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { CheckboxMark, checkboxSurface } from '@/components/library/checkbox';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  compactControlHeights,
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const TreeContext = createContext<{ size: StandardControlSize; checkable: boolean }>({
  size: 'md',
  checkable: false,
});

const treeLabelVariants = cva('', {
  variants: {
    size: {
      xs: `${controlMinHeights.xs} ${controlTextSizes.xs}`,
      sm: `${controlMinHeights.sm} ${controlTextSizes.sm}`,
      md: `${controlMinHeights.md} ${controlTextSizes.md}`,
      lg: `${controlMinHeights.lg} ${controlTextSizes.lg}`,
    } satisfies Record<StandardControlSize, string>,
  },
});

const rowStates =
  '[&_[data-slot=tree-item]]:outline-none [&_[data-slot=tree-label]:not([data-disabled])]:cursor-pointer [&_[data-slot=tree-label][data-disabled]]:cursor-not-allowed [&_[data-slot=tree-label][data-disabled]]:opacity-50 [&_[data-slot=tree-label]:is([data-selected],[data-current])]:bg-muted/45 [&_[data-slot=tree-label]:is([data-selected],[data-current])]:font-medium [&_[data-slot=tree-item]:focus-visible>[data-slot=tree-label]]:text-accent-foreground [&_[data-slot=tree-item]:focus-visible>[data-slot=tree-label]]:ring-2 [&_[data-slot=tree-item]:focus-visible>[data-slot=tree-label]]:ring-ring/30 [&_[data-slot=tree-item]:focus-visible>[data-slot=tree-label]]:ring-inset [&_[data-slot=tree-label][data-pending]]:opacity-65';

const groups =
  '[&_[data-slot=tree-group]]:h-(--tree-group-height) [&_[data-slot=tree-group]]:overflow-hidden [&_[data-slot=tree-group]]:transition-[height] [&_[data-slot=tree-group]]:duration-150 [&_[data-slot=tree-group]]:ease-out [&_[data-slot=tree-group]:is([data-starting-style],[data-ending-style])]:h-0 motion-reduce:[&_[data-slot=tree-group]]:transition-none';

type TreeProps<Mode extends TreeMode = 'single'> = SDKTreeProps<Mode> & {
  size?: StandardControlSize;
  slidingHighlight?: boolean;
};

function Tree<Mode extends TreeMode = 'single'>({
  size = 'md',
  slidingHighlight: animatedHighlight = true,
  className,
  children,
  ...props
}: TreeProps<Mode>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector:
      '[data-slot="tree-label"]:not([data-disabled], :has([data-slot="tree-indicator"]:hover))',
    focusItemSelector: ':scope > [data-slot="tree-label"]',
    disabled: !animatedHighlight,
  });

  const checkable = Boolean(props.checkable);
  const contextValue = useMemo(() => ({ size, checkable }), [size, checkable]);
  const resolvedItems = useMemo(() => {
    if (children != null) return undefined;
    return props.items ?? (props.paths ? treeFromPaths(props.paths) : undefined);
  }, [children, props.items, props.paths]);

  return (
    <TreeContext value={contextValue}>
      <div
        ref={containerRef}
        className={cn(
          'relative isolate w-full min-w-0',
          typeof className === 'string' && className,
        )}
      >
        {animatedHighlight && (
          <span aria-hidden="true" style={highlightStyle} className={cn(slidingHighlight, 'z-0')} />
        )}
        <SDKTree<Mode>
          {...props}
          data-size={size}
          className={partClass(
            'w-full min-w-0 text-foreground',
            rowStates,
            animatedHighlight
              ? '[&_[data-slot=tree-label]]:relative [&_[data-slot=tree-label]]:z-10'
              : '[&_[data-slot=tree-label]:not([data-disabled],:has([data-slot=tree-indicator]:hover)):hover]:bg-accent [&_[data-slot=tree-item]:focus-visible>[data-slot=tree-label]]:bg-accent',
            groups,
            typeof className === 'function' ? className : undefined,
          )}
        >
          {children ?? (resolvedItems ? <TreeItems items={resolvedItems} /> : undefined)}
        </SDKTree>
      </div>
    </TreeContext>
  );
}

function TreeItemLabel({ className, ...props }: ComponentProps<typeof SDKTreeItemLabel>) {
  const { size } = useContext(TreeContext);
  return (
    <SDKTreeItemLabel
      {...props}
      data-size={size}
      className={partClass(
        `flex min-w-0 touch-manipulation items-center gap-2 ${concentricRadius} py-1 pe-2 ps-[calc(0.5rem+(var(--tree-level,1)-1)*1rem)] transition-colors wrap-anywhere motion-reduce:transition-none [&:not([data-branch])]:ps-[calc(2rem+(var(--tree-level,1)-1)*1rem)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground`,
        treeLabelVariants({ size }),
        className,
      )}
    />
  );
}

function TreeItems({ items }: { items: TreeItemData[] }) {
  const { checkable } = useContext(TreeContext);
  return items.map((item) => (
    <TreeItem
      key={item.value}
      value={item.value}
      branch={item.children !== undefined}
      disabled={item.disabled}
    >
      <TreeItemLabel
        // biome-ignore lint/a11y/useAnchorContent: children are injected by TreeItemLabel's render prop
        render={item.href ? <a href={item.href} /> : undefined}
      >
        {item.children !== undefined && <TreeItemIndicator />}
        {checkable && <TreeItemCheckbox />}
        {item.label}
      </TreeItemLabel>
      {item.children && (
        <TreeGroup>
          <TreeItems items={item.children} />
        </TreeGroup>
      )}
    </TreeItem>
  ));
}

function TreeItemIndicator({
  children,
  className,
  ...props
}: ComponentProps<typeof SDKTreeItemIndicator>) {
  return (
    <SDKTreeItemIndicator
      {...props}
      className={partClass(
        'pointer-events-auto grid size-4 shrink-0 place-items-center rounded-sm text-muted-foreground hover:not-data-disabled:bg-accent hover:not-data-disabled:text-accent-foreground [&>svg]:pointer-events-none [&>svg]:size-3.5 [&>svg]:transition-transform [&>svg]:duration-150 motion-reduce:[&>svg]:transition-none data-expanded:[&>svg]:rotate-90 rtl:not-data-expanded:[&>svg]:rotate-180',
        className,
      )}
    >
      {children ?? <ChevronRight aria-hidden="true" />}
    </SDKTreeItemIndicator>
  );
}

function TreeItemCheckbox({
  children,
  className,
  ...props
}: ComponentProps<typeof SDKTreeItemCheckbox>) {
  return (
    <SDKTreeItemCheckbox
      {...props}
      className={(state) =>
        cn(
          'group/checkbox-indicator inline-grid shrink-0 place-items-center rounded-sm border bg-clip-padding [&>svg]:size-3.5',
          compactControlHeights.xs,
          'aspect-square',
          checkboxSurface(state.checked !== false),
          typeof className === 'function' ? className(state) : className,
        )
      }
    >
      {(state) => {
        if (typeof children === 'function') return children(state);
        if (children != null) return children;
        return state.checked === false ? null : (
          <CheckboxMark mixed={state.checked === 'indeterminate'} />
        );
      }}
    </SDKTreeItemCheckbox>
  );
}

export type {
  TreeActionDetails,
  TreeCheckStrategy,
  TreeController,
  TreeItemData,
  TreeMode,
  TreeOptions,
  TreeRow,
  TreeValue,
} from '@ui-sdk/react/tree';
export {
  createTreeController,
  TreeGroup,
  TreeItem,
  toggleTreeChecked,
  treeCheckedStates,
  treeFromPaths,
  visibleTreeRows,
} from '@ui-sdk/react/tree';
export type { TreeProps };
export { Tree, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel, TreeItems };
