'use client';

import { useState } from 'react';
import { Authentication } from '@/components/library/authentication';
import { DvApple, DvGoogle } from '@/components/library/dv-icons';

function AuthenticationDemo() {
  const [status, setStatus] = useState('');

  return (
    <div className="grid w-full min-w-0 justify-items-center gap-3">
      <Authentication
        onSignIn={() => setStatus('Demo sign-in submitted.')}
        onSignUp={() => setStatus('Demo registration submitted.')}
        onForgotPassword={() => setStatus('Use demo reset code 123456.')}
        onVerifyResetCode={({ code }) => {
          if (code !== '123456') throw new Error('Incorrect demo code');
          return 'demo-reset-token';
        }}
        onResetPassword={() => {
          setStatus('Demo password reset completed.');
        }}
        providers={[
          {
            label: 'Continue with Google',
            icon: <DvGoogle />,
            onSignIn: () => setStatus('Google sign-in selected in the demo.'),
          },
          {
            label: 'Continue with Apple',
            icon: <DvApple />,
            onSignIn: () => setStatus('Apple sign-in selected in the demo.'),
          },
        ]}
      />
      <p role="status" className="text-center text-sm text-muted-foreground">
        {status || 'Demo only. Use sample credentials.'}
      </p>
    </div>
  );
}

export { AuthenticationDemo };
