import {
  WalletCard,
  WalletCardAccount,
  WalletCardAccountName,
  WalletCardBalance,
  WalletCardLabel,
  WalletCardPocket,
  WalletCardStack,
  WalletCardSummary,
} from '@/components/library/wallet-card';

export function WalletCardStillDemo() {
  const accounts = [
    { id: 'studio', name: 'Studio' },
    { id: 'reserve', name: 'Reserve' },
  ];

  return (
    <WalletCard variant="outline" motion="none" material="flat">
      <WalletCardStack aria-label="Linked accounts">
        {accounts.map((account) => (
          <WalletCardAccount key={account.id}>
            <WalletCardAccountName title={account.name}>{account.name}</WalletCardAccountName>
          </WalletCardAccount>
        ))}
      </WalletCardStack>
      <WalletCardPocket>
        <WalletCardSummary>
          <WalletCardLabel>Available balance</WalletCardLabel>
          <WalletCardBalance>$24,680.00</WalletCardBalance>
        </WalletCardSummary>
      </WalletCardPocket>
    </WalletCard>
  );
}
