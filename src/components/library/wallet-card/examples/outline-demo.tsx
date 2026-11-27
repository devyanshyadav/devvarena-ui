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

export function WalletCardOutlineDemo() {
  const accounts = [
    { id: 'business', name: 'Business', className: 'bg-accent text-accent-foreground' },
    { id: 'personal', name: 'Personal', className: 'bg-background text-foreground' },
    { id: 'savings', name: 'Savings', reference: '•• 1630' },
    { id: 'joint', name: 'Joint account', reference: '•• 9251' },
  ];

  return (
    <WalletCard variant="outline">
      <WalletCardStack aria-label="Linked accounts">
        {accounts.map((account) => (
          <WalletCardAccount key={account.id} className={account.className}>
            <WalletCardAccountName title={account.name}>{account.name}</WalletCardAccountName>
            <WalletCardAccountReference title={account.reference}>
              {account.reference}
            </WalletCardAccountReference>
          </WalletCardAccount>
        ))}
      </WalletCardStack>
      <WalletCardPocket>
        <WalletCardSummary>
          <WalletCardLabel>Combined balance</WalletCardLabel>
          <WalletCardBalance>£12,450</WalletCardBalance>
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
          <span className="opacity-75">+{accounts.length - 2} more accounts</span>
        </WalletCardFooter>
      </WalletCardPocket>
    </WalletCard>
  );
}
