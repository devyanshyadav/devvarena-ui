'use client';

import { useAsyncOptions } from '@ui-sdk/react/async-options';
import { useState } from 'react';
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxStatus,
  ComboboxTrigger,
} from '@/components/library/combobox';
import { GlobeIcon } from '@/components/library/soft-icons';
import { ValueTransition } from '@/hooks/use-value-transition';

type Region = {
  value: string;
  label: string;
  code: string;
};

const regionCatalog: Region[] = [
  { value: 'us-east-1', label: 'US East (Virginia)', code: 'IAD' },
  { value: 'us-west-2', label: 'US West (Oregon)', code: 'PDX' },
  { value: 'ca-central-1', label: 'Canada (Montreal)', code: 'YUL' },
  { value: 'sa-east-1', label: 'South America (São Paulo)', code: 'GRU' },
  { value: 'eu-west-1', label: 'Europe (Ireland)', code: 'DUB' },
  { value: 'eu-west-2', label: 'Europe (London)', code: 'LHR' },
  { value: 'eu-central-1', label: 'Europe (Frankfurt)', code: 'FRA' },
  { value: 'eu-north-1', label: 'Europe (Stockholm)', code: 'ARN' },
  { value: 'ap-south-1', label: 'Asia Pacific (Mumbai)', code: 'BOM' },
  { value: 'ap-southeast-1', label: 'Asia Pacific (Singapore)', code: 'SIN' },
  { value: 'ap-northeast-1', label: 'Asia Pacific (Tokyo)', code: 'NRT' },
  { value: 'ap-southeast-2', label: 'Asia Pacific (Sydney)', code: 'SYD' },
];

function searchRegions(query: string, { signal, page }: { signal: AbortSignal; page: number }) {
  return new Promise<{ items: Region[]; hasMore: boolean }>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      const needle = query.trim().toLowerCase();
      const matched = regionCatalog.filter(
        (region) =>
          region.label.toLowerCase().includes(needle) || region.code.toLowerCase().includes(needle),
      );
      const pageSize = 6;
      resolve({
        items: matched.slice(page * pageSize, (page + 1) * pageSize),
        hasMore: matched.length > (page + 1) * pageSize,
      });
    }, 300);
    signal.addEventListener('abort', () => {
      window.clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

function ComboboxAsyncSearchDemo() {
  const [query, setQuery] = useState('');
  const results = useAsyncOptions(searchRegions, { immediate: true });

  return (
    <div className="grid w-full max-w-sm gap-2">
      <Combobox
        items={results.items}
        filter={false}
        status={results.status}
        query={query}
        onQueryChange={(next) => {
          setQuery(next);
          results.setQuery(next);
        }}
        onLoadMore={results.loadMore}
      >
        <ComboboxLabel>Deployment region</ComboboxLabel>
        <div className="relative">
          <ComboboxInput placeholder="Search city or airport code…" className="pe-16" />
          <div className="absolute inset-y-0 end-1 flex items-center">
            <ComboboxClear size="icon-xs" aria-label="Clear region" />
            <ComboboxTrigger size="icon-xs" aria-label="Toggle regions" />
          </div>
        </div>
        <ComboboxContent mobileTitle="Deployment region">
          <ComboboxEmpty>
            {(state) =>
              state.empty && !state.loading ? `No regions match "${state.query}".` : null
            }
          </ComboboxEmpty>
          <ComboboxList>
            {(results.items as Region[]).map((region) => (
              <ComboboxItem key={region.value} value={region.value} label={region.label}>
                <ComboboxItemIcon>
                  <GlobeIcon />
                </ComboboxItemIcon>
                <ComboboxItemText>{region.label}</ComboboxItemText>
                <span className="font-mono text-xs text-muted-foreground">{region.code}</span>
                <ComboboxItemIndicator />
              </ComboboxItem>
            ))}
          </ComboboxList>
          <ComboboxStatus>
            {(state) => (
              <ValueTransition
                value={
                  state.loading
                    ? 'Loading regions…'
                    : `${results.items.length} region${results.items.length === 1 ? '' : 's'} loaded`
                }
              />
            )}
          </ComboboxStatus>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

export { ComboboxAsyncSearchDemo };
