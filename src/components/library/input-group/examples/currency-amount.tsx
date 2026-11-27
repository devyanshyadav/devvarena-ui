'use client';

import { useState } from 'react';
import { InputGroup, InputGroupItem, InputGroupText } from '@/components/library/input-group';
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from '@/components/library/number-input';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';

const currencies = [
  { value: 'USD', symbol: '$' },
  { value: 'EUR', symbol: '€' },
  { value: 'GBP', symbol: '£' },
  { value: 'JPY', symbol: '¥' },
];

export function InputGroupCurrencyDemo() {
  const [currency, setCurrency] = useState('USD');
  const [amount, setAmount] = useState<number | null>(240);
  const symbol = currencies.find((c) => c.value === currency)?.symbol ?? '$';

  return (
    <InputGroup size="sm" aria-label="Invoice amount" className="w-full max-w-xs">
      <InputGroupItem>
        <InputGroupText>{symbol}</InputGroupText>
      </InputGroupItem>
      <InputGroupItem grow>
        <NumberInput
          value={amount}
          onValueChange={setAmount}
          min={0}
          step={10}
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        >
          <NumberInputGroup>
            <NumberInputControl aria-label="Amount" />
          </NumberInputGroup>
        </NumberInput>
      </InputGroupItem>
      <InputGroupItem>
        <Select
          items={currencies.map((c) => c.value)}
          value={currency}
          onValueChange={(value) => {
            if (value) setCurrency(value);
          }}
        >
          <SelectTrigger aria-label="Currency" className="w-22">
            <SelectValue />
          </SelectTrigger>
          <SelectContent />
        </Select>
      </InputGroupItem>
    </InputGroup>
  );
}
