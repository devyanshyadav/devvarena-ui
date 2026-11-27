import {
  WalletCard,
  WalletCardBalance,
  WalletCardLabel,
  WalletCardPocket,
  WalletCardStack,
  WalletCardSummary,
} from '@/components/library/wallet-card';

export function WalletCardEmptyDemo() {
  return (
    <WalletCard variant="outline">
      <WalletCardStack aria-hidden="true" />
      <WalletCardPocket>
        <WalletCardSummary>
          <WalletCardLabel>No linked accounts</WalletCardLabel>
          <WalletCardBalance>$0.00</WalletCardBalance>
        </WalletCardSummary>
      </WalletCardPocket>
    </WalletCard>
  );
}
