'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import { Input } from '@/components/library/input';
import { LockIcon, PlusIcon } from '@/components/library/soft-icons';

const defaultExpiry = '90 days';

function DialogFormDemo() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [expiry, setExpiry] = useState(defaultExpiry);
  const [notice, setNotice] = useState('');
  const dirty = name !== '' || expiry !== defaultExpiry;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
      setName('');
      setExpiry(defaultExpiry);
      setNotice('');
    }, 600);
  };

  return (
    <Dialog
      open={open}
      dismissible={!dirty && !loading}
      onDismissAttempt={() =>
        setNotice(loading ? 'Creating the token…' : 'Use Cancel to discard your changes.')
      }
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setName('');
          setExpiry(defaultExpiry);
          setNotice('');
        }
      }}
    >
      <DialogTrigger variant="outline">
        <PlusIcon aria-hidden="true" />
        Generate secret token
      </DialogTrigger>
      <DialogContent initialFocus="input" showClose={!loading}>
        <form onSubmit={handleSubmit} className="contents">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-muted text-foreground">
                <LockIcon aria-hidden="true" className="size-4" />
              </span>
              <DialogTitle>Generate API access token</DialogTitle>
            </div>
            <DialogDescription>
              Create a scoped credential for CI/CD automation or local CLI scripts.
            </DialogDescription>
          </DialogHeader>

          <DialogBody className="space-y-4">
            <Input
              label="Token label"
              name="token_label"
              placeholder="e.g. GitHub Actions CI"
              description="A recognisable identifier for your team's access audit logs."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Expiry period"
              name="expiry"
              placeholder="90 days (recommended)"
              description="Tokens automatically revoke after the configured window."
              value={expiry}
              onChange={(event) => setExpiry(event.target.value)}
            />
            {notice && (
              <p role="status" className="text-xs text-muted-foreground">
                {notice}
              </p>
            )}
          </DialogBody>

          <DialogFooter>
            <DialogClose type="button" variant="ghost" size="md" disabled={loading}>
              Cancel
            </DialogClose>
            <Button type="submit" variant="primary" loading={loading} disabled={!name.trim()}>
              Create token
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { DialogFormDemo };
