// biome-ignore-all lint/performance/noImgElement: Framework-independent examples use local static brand SVGs.
import type { CSSProperties } from 'react';
import {
  WalletCard,
  WalletCardAccount,
  WalletCardAccountIcon,
  WalletCardAccountItem,
  WalletCardAccountName,
  WalletCardAccountReference,
  WalletCardAccounts,
  WalletCardBalance,
  WalletCardDisclosure,
  WalletCardLabel,
  WalletCardPocket,
  WalletCardStack,
  WalletCardSummary,
  WalletCardTrigger,
} from '@/components/library/wallet-card';

export function WalletCardDemo() {
  const accounts = [
    {
      id: 'studio',
      name: 'Studio',
      reference: '•• 0842',
      icon: (
        <img
          width={24}
          height={24}
          src="/brand-icons/visa.svg"
          alt=""
          aria-hidden="true"
          className="size-6 object-contain dark:invert"
        />
      ),
      style: { backgroundColor: '#ba936d', color: '#281d14' },
    },
    {
      id: 'reserve',
      name: 'Reserve',
      reference: '•• 6109',
      icon: (
        <img
          width={24}
          height={24}
          src="/brand-icons/mastercard.svg"
          alt=""
          aria-hidden="true"
          className="size-6 object-contain dark:invert"
        />
      ),
      style: { backgroundColor: '#285e5c', color: '#f2fbf7' },
    },
  ];

  return (
    <WalletCard
      style={
        {
          '--wallet-pocket-background': '#44372f',
          '--wallet-pocket-foreground': '#f5ece1',
          '--wallet-pocket-border': '#5a483b',
          '--wallet-pocket-highlight': '#9d8169',
        } as CSSProperties
      }
    >
      <WalletCardStack aria-label="Linked accounts">
        {accounts.map((account) => (
          <WalletCardAccount key={account.id} style={account.style}>
            <WalletCardAccountIcon>{account.icon}</WalletCardAccountIcon>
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
          <WalletCardBalance>$24,680.00</WalletCardBalance>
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
      </WalletCardPocket>
    </WalletCard>
  );
}
