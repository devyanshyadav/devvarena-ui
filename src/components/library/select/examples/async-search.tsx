'use client';

import { useAsyncOptions } from '@ui-sdk/react/async-options';
import { useState } from 'react';
import {
  Select,
  SelectClear,
  SelectContent,
  SelectEmpty,
  SelectField,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectStatus,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { GlobeIcon } from '@/components/library/soft-icons';
import { ValueTransition } from '@/hooks/use-value-transition';

type RegionOption = {
  value: string;
  label: string;
  code: string;
};

const regionDirectory: RegionOption[] = [
  { value: 'us-east-1', label: 'US East (Virginia)', code: 'IAD' },
  { value: 'us-west-2', label: 'US West (Oregon)', code: 'PDX' },
  { value: 'ca-central-1', label: 'Canada (Montreal)', code: 'YUL' },
  { value: 'sa-east-1', label: 'South America (São Paulo)', code: 'GRU' },
  { value: 'eu-west-1', label: 'Europe (Ireland)', code: 'DUB' },
  { value: 'eu-west-2', label: 'Europe (London)', code: 'LHR' },
  { value: 'eu-central-1', label: 'Europe (Frankfurt)', code: 'FRA' },
  { value: 'eu-north-1', label: 'Europe (Stockholm)', code: 'ARN' },
  { value: 'me-central-1', label: 'Middle East (UAE)', code: 'DXB' },
  { value: 'af-south-1', label: 'Africa (Cape Town)', code: 'CPT' },
  { value: 'ap-south-1', label: 'Asia Pacific (Mumbai)', code: 'BOM' },
  { value: 'ap-southeast-1', label: 'Asia Pacific (Singapore)', code: 'SIN' },
  { value: 'ap-northeast-1', label: 'Asia Pacific (Tokyo)', code: 'NRT' },
  { value: 'ap-northeast-2', label: 'Asia Pacific (Seoul)', code: 'ICN' },
  { value: 'ap-southeast-2', label: 'Asia Pacific (Sydney)', code: 'SYD' },
];

function searchRegions(query: string, { signal, page }: { signal: AbortSignal; page: number }) {
  return new Promise<{ items: RegionOption[]; hasMore: boolean }>((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase();
      const matched = regionDirectory.filter(
        (region) =>
          region.label.toLowerCase().includes(needle) || region.code.toLowerCase().includes(needle),
      );
      const pageSize = 6;
      resolve({
        items: matched.slice(page * pageSize, (page + 1) * pageSize),
        hasMore: matched.length > (page + 1) * pageSize,
      });
    }, 320);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

function SelectAsyncSearchDemo() {
  const [query, setQuery] = useState('');
  const results = useAsyncOptions(searchRegions, { immediate: true });

  return (
    <SelectField>
      <Select
        items={results.items}
        filter={false}
        status={results.status}
        query={query}
        onQueryChange={(next) => {
          setQuery(next);
          results.setQuery(next);
        }}
        onLoadMore={results.loadMore}
        placeholder="Search cloud regions…"
      >
        <SelectLabel>Deployment region</SelectLabel>
        <div className="relative">
          <SelectTrigger>
            <GlobeIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectClear
            className="absolute end-10 top-1/2 z-10 -translate-y-1/2"
            aria-label="Clear region"
          />
        </div>
        <SelectContent mobileTitle="Deployment region">
          <SelectInput aria-label="Search regions" placeholder="Search by city or airport code…" />
          <SelectEmpty>
            {(state) =>
              state.empty && !state.loading ? `No regions match "${state.query}".` : null
            }
          </SelectEmpty>
          <SelectList>
            {(state) =>
              (state.items as RegionOption[]).map((region) => (
                <SelectItem
                  key={region.value}
                  value={region.value}
                  label={region.label}
                  description={region.code}
                >
                  <SelectItemText>
                    {(textState) =>
                      textState.segments.map((segment) =>
                        segment.match ? (
                          <strong
                            key={`${segment.text}-match`}
                            className="font-semibold text-foreground"
                          >
                            {segment.text}
                          </strong>
                        ) : (
                          segment.text
                        ),
                      )
                    }
                  </SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))
            }
          </SelectList>
          <SelectStatus>
            {(state) => (
              <ValueTransition
                value={
                  state.loading
                    ? 'Loading regions…'
                    : state.status === 'error'
                      ? 'Could not load regions.'
                      : `${state.count} region${state.count === 1 ? '' : 's'} loaded`
                }
              />
            )}
          </SelectStatus>
        </SelectContent>
      </Select>
    </SelectField>
  );
}

export { SelectAsyncSearchDemo };
