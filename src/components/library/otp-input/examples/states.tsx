'use client';

import { OTPInput, OTPInputGroup, OTPInputSlot } from '@/components/library/otp-input';

const examples = [
  { size: 'xs', label: 'Disabled code', disabled: true },
  { size: 'sm', label: 'Read-only code', readOnly: true },
  { size: 'md', label: 'Masked code', masked: true },
  { size: 'lg', label: 'Hex code', pattern: /[A-F0-9]/i },
] as const;

function OTPInputStatesDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {examples.map(({ size, label, ...options }) => {
        const { masked, ...props } = { masked: false, ...options };
        return (
          <div key={size} className="grid justify-items-start gap-2">
            <span className="text-sm font-medium">{label}</span>
            <OTPInput size={size} aria-label={label} maxLength={4} defaultValue="12" {...props}>
              <OTPInputGroup>
                {[0, 1, 2, 3].map((index) => (
                  <OTPInputSlot index={index} key={index}>
                    {masked ? ({ char }) => (char ? '•' : null) : undefined}
                  </OTPInputSlot>
                ))}
              </OTPInputGroup>
            </OTPInput>
          </div>
        );
      })}
    </div>
  );
}

export { OTPInputStatesDemo };
