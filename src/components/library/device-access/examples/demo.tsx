'use client';

import { useId, useState } from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/components/library/card';
import {
  DvMicrophone,
  DvMonitor,
  DvShieldCheck,
  DvStop,
  DvVideo,
} from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import {
  List,
  ListItem,
  ListItemAction,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItems,
} from '@/components/library/list';
import { Switch, SwitchThumb } from '@/components/library/switch';
import { useDeviceAccess } from '@/hooks/use-device-access';
import { cn } from '@/lib/utils';

const devices = [
  {
    key: 'microphone',
    label: 'Microphone',
    description: 'Let others hear you.',
    icon: DvMicrophone,
  },
  { key: 'camera', label: 'Camera', description: 'Let others see you.', icon: DvVideo },
  {
    key: 'screen',
    label: 'Screen sharing',
    description: 'Present a window or your screen.',
    icon: DvMonitor,
  },
] as const;

export function DeviceAccessDemo() {
  const id = useId();
  const { devices: access, start, stop, stopAll } = useDeviceAccess();
  const [message, setMessage] = useState('');
  return (
    <Card
      className="max-w-md"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <CardHeader>
        <CardHeaderText className="flex-1">
          <CardTitle as="h2" id={`${id}-title`} className="flex max-w-none items-center gap-2.5">
            <DvShieldCheck aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            Make yourself at home
          </CardTitle>
          <CardDescription id={`${id}-description`}>
            Choose what you’d like to share.
          </CardDescription>
        </CardHeaderText>
      </CardHeader>
      <CardContent>
        <List variant="plain">
          <ListItems divided={false} aria-label="Device access">
            {devices.map(({ key, label, description, icon: Icon }) => (
              <ListItem key={key} className="flex-wrap items-start gap-3 py-3 md:items-center">
                <ListItemMedia
                  className={cn(
                    'size-10 border border-border/60 bg-muted/50 text-muted-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] [&_svg]:size-5',
                    'group-has-[[data-checked]]/list-item:border-primary/30 group-has-[[data-checked]]/list-item:bg-primary/10 group-has-[[data-checked]]/list-item:text-primary',
                  )}
                >
                  <Icon aria-hidden="true" />
                </ListItemMedia>
                <ListItemContent>
                  <div className="flex flex-wrap items-center gap-2">
                    <Label htmlFor={`${id}-${key}`} className="cursor-pointer text-sm font-medium">
                      {label}
                    </Label>
                    <Badge
                      size="sm"
                      status={
                        access[key].error
                          ? 'error'
                          : access[key].pending
                            ? 'progress'
                            : access[key].stream
                              ? 'success'
                              : 'neutral'
                      }
                      icon={
                        !access[key].error && !access[key].pending && !access[key].stream
                          ? null
                          : undefined
                      }
                      animated={access[key].pending}
                    >
                      {access[key].error
                        ? 'Access issue'
                        : access[key].pending
                          ? 'Requesting'
                          : access[key].stream
                            ? 'Active'
                            : 'Off'}
                    </Badge>
                  </div>
                  <ListItemDescription
                    id={`${id}-${key}-help`}
                    role={access[key].error ? 'alert' : undefined}
                  >
                    {access[key].error ||
                      (access[key].pending
                        ? 'Waiting for browser permission…'
                        : access[key].stream
                          ? 'Active — turn off to stop access.'
                          : description)}
                  </ListItemDescription>
                </ListItemContent>
                <ListItemAction className="ms-auto">
                  <Switch
                    id={`${id}-${key}`}
                    name={key}
                    size="sm"
                    checked={!!access[key].stream}
                    aria-busy={access[key].pending}
                    readOnly={access[key].pending}
                    aria-describedby={`${id}-${key}-help`}
                    onCheckedChange={(checked) => {
                      if (checked) void start(key);
                      else stop(key);
                      setMessage('');
                    }}
                  >
                    <SwitchThumb />
                  </Switch>
                </ListItemAction>
              </ListItem>
            ))}
          </ListItems>
        </List>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <div className="flex w-full gap-2">
          <Button
            className="flex-1"
            onClick={() =>
              setMessage(
                `Active devices: ${
                  devices
                    .filter(({ key }) => access[key].stream)
                    .map(({ label }) => label)
                    .join(', ') || 'no devices selected'
                }.`,
              )
            }
          >
            Continue
          </Button>
          <Button
            data-fixed
            variant="secondary"
            size="icon-md"
            aria-label="Stop all devices"
            title="Stop all devices"
            disabled={!devices.some(({ key }) => access[key].stream?.active)}
            onClick={() => {
              stopAll();
              setMessage('All device access stopped.');
            }}
          >
            <DvStop aria-hidden="true" />
          </Button>
        </div>
        <p className="m-0 text-xs leading-relaxed text-muted-foreground">
          Enabling a device requests real browser access. Nothing is recorded or sent.
        </p>
        {message ? (
          <Alert key={message} tone="info" variant="soft" size="sm" duration={4000} role="status">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>{message}</AlertTitle>
            </AlertContent>
          </Alert>
        ) : null}
      </CardFooter>
    </Card>
  );
}
