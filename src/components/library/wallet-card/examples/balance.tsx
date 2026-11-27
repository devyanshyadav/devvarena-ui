//#region imports
'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { EyeIcon as Eye, EyeOffIcon as EyeOff } from '@/components/library/soft-icons';
import {
  WalletCard,
  WalletCardAccount,
  WalletCardAccountItem,
  WalletCardAccountName,
  WalletCardAccountReference,
  WalletCardAccounts,
  WalletCardBalance,
  WalletCardDisclosure,
  WalletCardFooter,
  WalletCardLabel,
  WalletCardPocket,
  WalletCardStack,
  WalletCardSummary,
  WalletCardTrigger,
} from '@/components/library/wallet-card';
//#endregion

//#region visibility
export function WalletCardBalanceDemo() {
  const [hidden, setHidden] = useState(false);

  const accounts = [
    { id: 'everyday', name: 'Everyday', reference: '•• 4028' },
    { id: 'reserve', name: 'Reserve' },
  ];

  return (
    <WalletCard>
      <WalletCardStack aria-label="Linked accounts">
        {accounts.map((account) => (
          <WalletCardAccount key={account.id}>
            <WalletCardAccountName title={account.name}>{account.name}</WalletCardAccountName>
            <WalletCardAccountReference title={account.reference}>
              {account.reference}
            </WalletCardAccountReference>
          </WalletCardAccount>
        ))}
      </WalletCardStack>
      <WalletCardPocket>
        <WalletCardSummary>
          <WalletCardLabel>Available balance</WalletCardLabel>
          <WalletCardBalance>
            {hidden ? (
              <>
                <span aria-hidden="true">••••••</span>
                <span className="sr-only">Balance hidden</span>
              </>
            ) : (
              '$24,680.00'
            )}
          </WalletCardBalance>
        </WalletCardSummary>
        <WalletCardDisclosure>
          <WalletCardTrigger />
          <WalletCardAccounts aria-label="Linked accounts">
            {accounts.map((account) => (
              <WalletCardAccountItem key={account.id}>
                <WalletCardAccountName>{account.name}</WalletCardAccountName>
                <WalletCardAccountReference>{account.reference}</WalletCardAccountReference>
              </WalletCardAccountItem>
            ))}
          </WalletCardAccounts>
        </WalletCardDisclosure>
        <WalletCardFooter>
          <Button
            size="sm"
            variant="ghost"
            aria-pressed={hidden}
            onClick={() => setHidden((value) => !value)}
            className="h-8 gap-2 rounded-md px-2 text-current hover:bg-primary-foreground/10 hover:text-current focus-visible:ring-current focus-visible:ring-offset-0"
          >
            {hidden ? (
              <EyeOff aria-hidden="true" className="size-3.5" />
            ) : (
              <Eye aria-hidden="true" className="size-3.5" />
            )}
            Hide balance
          </Button>
        </WalletCardFooter>
      </WalletCardPocket>
    </WalletCard>
  );
}
//#endregion
