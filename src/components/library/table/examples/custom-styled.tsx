'use client';

import { ArrowDown, ArrowUp, Check, RotateCcw, Search } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Checkbox } from '@/components/library/checkbox';
import { IconTile } from '@/components/library/icon-tile';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import {
  createPopoverController,
  Popover,
  PopoverAction,
  PopoverContent,
  PopoverList,
  PopoverTrigger,
} from '@/components/library/popover';
import { Separator } from '@/components/library/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';
import { concentricRadius } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const workflows = [
  {
    name: 'alpha-pipeline',
    description: 'Validates sample payload schemas and logs mock validation warnings.',
    type: 'Core',
    typeStatus: 'progress',
    agent: 'Schema Bot',
    extraAgents: 3,
    author: 'Ada',
    initials: 'AL',
    updated: '1w ago',
    updatedHours: 168,
  },
  {
    name: 'beta-preview',
    description: 'Spins up disposable sandbox previews with placeholder seed data.',
    type: 'Platform',
    typeStatus: 'info',
    agent: 'Preview Runner',
    extraAgents: 2,
    author: 'Alan',
    initials: 'AT',
    updated: '3d ago',
    updatedHours: 72,
  },
  {
    name: 'gamma-audit',
    description: 'Checks sample UI states for contrast, focus order, and label coverage.',
    type: 'Interface',
    typeStatus: 'success',
    agent: 'Audit Helper',
    extraAgents: 1,
    author: 'Grace',
    initials: 'GH',
    updated: '1d ago',
    updatedHours: 24,
  },
  {
    name: 'delta-profiler',
    description: 'Simulates query latency and flags unindexed fields in demo tables.',
    type: 'Storage',
    typeStatus: 'warning',
    agent: 'Query Scout',
    extraAgents: 4,
    author: 'Linus',
    initials: 'LT',
    updated: '5h ago',
    updatedHours: 5,
  },
] as const;

type ColumnKey = 'name' | 'description' | 'type' | 'agent' | 'author' | 'updated';
type SortDirection = 'asc' | 'desc';

interface ColumnConfig {
  key: ColumnKey;
  label: string;
  sortLabels: readonly [string, string];
  defaultWidth: number;
  minWidth: number;
  resizable?: boolean;
  filterable?: boolean;
}

const columns: readonly ColumnConfig[] = [
  {
    key: 'name',
    label: 'Name',
    sortLabels: ['Sort A → Z', 'Sort Z → A'],
    defaultWidth: 150,
    minWidth: 110,
    resizable: true,
    filterable: true,
  },
  {
    key: 'description',
    label: 'Description',
    sortLabels: ['Sort A → Z', 'Sort Z → A'],
    defaultWidth: 230,
    minWidth: 140,
    resizable: true,
  },
  {
    key: 'type',
    label: 'Type',
    sortLabels: ['Sort A → Z', 'Sort Z → A'],
    defaultWidth: 115,
    minWidth: 95,
    resizable: true,
    filterable: true,
  },
  {
    key: 'agent',
    label: 'Agents',
    sortLabels: ['Sort A → Z', 'Sort Z → A'],
    defaultWidth: 165,
    minWidth: 130,
    resizable: true,
    filterable: true,
  },
  {
    key: 'author',
    label: 'Author',
    sortLabels: ['Sort A → Z', 'Sort Z → A'],
    defaultWidth: 125,
    minWidth: 100,
    resizable: true,
    filterable: true,
  },
  {
    key: 'updated',
    label: 'Updated',
    sortLabels: ['Newest first', 'Oldest first'],
    defaultWidth: 105,
    minWidth: 90,
    filterable: true,
  },
];

interface ColumnMenuContentProps {
  column: ColumnConfig;
  search: string;
  selectedFilters: readonly string[];
  filterOptions: readonly string[];
  sortDir: SortDirection | null;
  onSearchChange: (value: string) => void;
  onToggleFilter: (value: string) => void;
  onSortChange: (dir: SortDirection | null) => void;
  onClearColumn: () => void;
}

function ColumnMenuContent({
  column,
  search,
  selectedFilters,
  filterOptions,
  sortDir,
  onSearchChange,
  onToggleFilter,
  onSortChange,
  onClearColumn,
}: ColumnMenuContentProps) {
  const filterGroupId = useId();
  const hasActiveState = Boolean(search || selectedFilters.length > 0 || sortDir);
  const visibleOptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return filterOptions;
    return filterOptions.filter((option) => option.toLowerCase().includes(query));
  }, [filterOptions, search]);

  return (
    <>
      <div className="p-2">
        <Input
          size="xs"
          variant="outline"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={`Search ${column.label.toLowerCase()}...`}
          icon={<Search className="size-3.5" />}
          aria-label={`Search ${column.label}`}
        />
      </div>
      <Separator />
      <PopoverList className="p-1">
        <PopoverAction
          size="xs"
          className="justify-between px-2 font-normal"
          onClick={() => onSortChange(sortDir === 'asc' ? null : 'asc')}
        >
          <span className="flex items-center gap-2">
            <ArrowUp className="size-3.5 text-muted-foreground" />
            {column.sortLabels[0]}
          </span>
          {sortDir === 'asc' && <Check className="size-3.5 text-primary" />}
        </PopoverAction>
        <PopoverAction
          size="xs"
          className="justify-between px-2 font-normal"
          onClick={() => onSortChange(sortDir === 'desc' ? null : 'desc')}
        >
          <span className="flex items-center gap-2">
            <ArrowDown className="size-3.5 text-muted-foreground" />
            {column.sortLabels[1]}
          </span>
          {sortDir === 'desc' && <Check className="size-3.5 text-primary" />}
        </PopoverAction>
      </PopoverList>
      {column.filterable && (
        <>
          <Separator />
          <div className="flex max-h-40 flex-col gap-0.5 overflow-y-auto p-1">
            <span className="px-2 py-1 text-xs font-medium text-muted-foreground">Filter</span>
            {visibleOptions.length > 0 ? (
              visibleOptions.map((option) => {
                const optionId = `${filterGroupId}-${option}`;
                return (
                  <div
                    key={option}
                    className={cn(
                      concentricRadius,
                      'flex items-center gap-2 px-2 py-1.5 text-xs transition-colors hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <Checkbox
                      id={optionId}
                      size="xs"
                      checked={selectedFilters.includes(option)}
                      onCheckedChange={() => onToggleFilter(option)}
                    />
                    <Label
                      htmlFor={optionId}
                      className="min-w-0 flex-1 cursor-pointer truncate text-xs font-normal"
                    >
                      {option}
                    </Label>
                  </div>
                );
              })
            ) : (
              <span className="px-2 py-1.5 text-xs text-muted-foreground">No matches</span>
            )}
          </div>
        </>
      )}
      {hasActiveState && (
        <>
          <Separator />
          <PopoverList className="p-1">
            <PopoverAction
              size="xs"
              className="gap-2 px-2 font-normal text-muted-foreground"
              onClick={onClearColumn}
            >
              <RotateCcw className="size-3.5" />
              Clear {column.label.toLowerCase()}
            </PopoverAction>
          </PopoverList>
        </>
      )}
    </>
  );
}

function TableCustomStyledDemo() {
  const [controller] = useState(() => createPopoverController<ColumnKey>());
  const [searches, setSearches] = useState<Partial<Record<ColumnKey, string>>>({});
  const [filters, setFilters] = useState<Partial<Record<ColumnKey, string[]>>>({});
  const [sort, setSort] = useState<{ key: ColumnKey; dir: SortDirection } | null>(null);

  const filterOptionsByColumn = useMemo(() => {
    const map = {} as Record<ColumnKey, string[]>;
    for (const column of columns) {
      map[column.key] = Array.from(new Set(workflows.map((row) => String(row[column.key]))));
    }
    return map;
  }, []);

  const visibleRows = useMemo(() => {
    const filtered = workflows.filter((row) =>
      columns.every(({ key }) => {
        const value = String(row[key]);
        const query = searches[key]?.trim().toLowerCase();
        if (query && !value.toLowerCase().includes(query)) return false;

        const selected = filters[key];
        if (selected && selected.length > 0 && !selected.includes(value)) return false;

        return true;
      }),
    );

    if (!sort) return filtered;

    return [...filtered].sort((a, b) => {
      const comparison =
        sort.key === 'updated'
          ? a.updatedHours - b.updatedHours
          : String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === 'asc' ? comparison : -comparison;
    });
  }, [searches, filters, sort]);

  const toggleFilter = (key: ColumnKey, option: string) => {
    setFilters((prev) => {
      const current = prev[key] ?? [];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [key]: next };
    });
  };

  const clearColumn = (key: ColumnKey) => {
    setSearches((prev) => ({ ...prev, [key]: '' }));
    setFilters((prev) => ({ ...prev, [key]: [] }));
    setSort((prev) => (prev?.key === key ? null : prev));
  };

  const resetAll = () => {
    setSearches({});
    setFilters({});
    setSort(null);
  };

  return (
    <>
      <Table
        variant="plain"
        bordered
        containerProps={{
          className: 'rounded-lg border border-border bg-muted/50',
        }}
        className="table-fixed border-separate border-spacing-0"
      >
        <TableHeader className="bg-transparent [&_tr]:border-b-0">
          <TableRow>
            {columns.map((column) => {
              const hasActiveState = Boolean(
                searches[column.key] ||
                  (filters[column.key]?.length ?? 0) > 0 ||
                  sort?.key === column.key,
              );
              return (
                <TableHead
                  key={column.key}
                  resizable={column.resizable}
                  defaultWidth={column.defaultWidth}
                  minWidth={column.minWidth}
                >
                  <PopoverTrigger
                    controller={controller}
                    payload={column.key}
                    variant="ghost"
                    size="xs"
                    className={cn(
                      '-ms-2 gap-1.5 font-medium text-muted-foreground hover:text-foreground',
                      hasActiveState && 'text-foreground',
                    )}
                  >
                    <span>{column.label}</span>
                    {hasActiveState && (
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                    )}
                  </PopoverTrigger>
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody className="[&_td]:border-t [&_td]:border-border [&_td]:bg-card [&_tr[aria-hidden]+tr_td:first-child]:rounded-tl-xl [&_tr[aria-hidden]+tr_td:last-child]:rounded-tr-xl [&_tr:last-child_td:first-child]:rounded-bl-lg [&_tr:last-child_td:last-child]:rounded-br-lg">
          {visibleRows.length > 0 ? (
            visibleRows.map((row) => (
              <TableRow key={row.name} className="border-b-0">
                <TableCell className="truncate font-mono text-xs font-medium">{row.name}</TableCell>
                <TableCell className="truncate text-muted-foreground">{row.description}</TableCell>
                <TableCell className="truncate">
                  <Badge size="xs" status={row.typeStatus} icon={null}>
                    {row.type}
                  </Badge>
                </TableCell>
                <TableCell className="truncate">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-medium text-primary">{row.agent}</span>
                    <Badge
                      size="xs"
                      status="neutral"
                      icon={null}
                      className="shrink-0 whitespace-nowrap"
                    >
                      +{row.extraAgents}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="truncate">
                  <div className="flex items-center gap-2">
                    <IconTile
                      size="xs"
                      variant="secondary"
                      className="shrink-0 rounded-full text-xs"
                    >
                      {row.initials}
                    </IconTile>
                    <span className="truncate">{row.author}</span>
                  </div>
                </TableCell>
                <TableCell className="truncate text-muted-foreground">{row.updated}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow className="border-b-0">
              <TableCell
                colSpan={columns.length}
                className="py-8 text-center text-muted-foreground"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-sm">No matching rows found.</span>
                  <Button variant="outline" size="xs" onClick={resetAll}>
                    Reset filters
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Popover controller={controller}>
        <PopoverContent<ColumnKey> align="start" sideOffset={8} className="w-60 p-0">
          {({ payload }) => {
            const activeColumn = payload ? columns.find((col) => col.key === payload) : undefined;
            if (!activeColumn) return null;
            return (
              <ColumnMenuContent
                column={activeColumn}
                search={searches[activeColumn.key] ?? ''}
                selectedFilters={filters[activeColumn.key] ?? []}
                filterOptions={filterOptionsByColumn[activeColumn.key]}
                sortDir={sort?.key === activeColumn.key ? sort.dir : null}
                onSearchChange={(value) =>
                  setSearches((prev) => ({ ...prev, [activeColumn.key]: value }))
                }
                onToggleFilter={(option) => toggleFilter(activeColumn.key, option)}
                onSortChange={(dir) => setSort(dir ? { key: activeColumn.key, dir } : null)}
                onClearColumn={() => clearColumn(activeColumn.key)}
              />
            );
          }}
        </PopoverContent>
      </Popover>
    </>
  );
}

export { TableCustomStyledDemo };
