'use client';

import { ArrowRight, BarChart3, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { type FormEvent, type ReactNode, useState } from 'react';
import { Alert, AlertContent, AlertDescription, AlertIcon } from '@/components/library/alert';
import { Button } from '@/components/library/button';
import { Card } from '@/components/library/card';
import { Checkbox } from '@/components/library/checkbox';
import { Field, FieldLabel } from '@/components/library/field';
import { IconTile } from '@/components/library/icon-tile';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Label } from '@/components/library/label';
import {
  createOTPInputController,
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from '@/components/library/otp-input';
import { Separator } from '@/components/library/separator';
import { cn } from '@/lib/utils';

type SignInCredentials = { email: string; password: string; remember?: boolean };
type SignUpCredentials = { name?: string; email: string; password: string };
type SignInProvider = {
  label: string;
  icon?: ReactNode;
  onSignIn: () => void | Promise<void>;
};

const screens = {
  'sign-in': {
    title: 'Sign in',
    description: 'Access your analytics workspace.',
    action: 'Sign in',
  },
  'sign-up': {
    title: 'Create an account',
    description: 'Get started with your own workspace.',
    action: 'Create account',
  },
  'forgot-password': {
    title: 'Forgot password?',
    description: 'Enter your email to request a six-digit reset code.',
    action: 'Send reset code',
  },
  'verify-code': {
    title: 'Verify your code',
    description: 'Enter the six-digit code sent to your email.',
    action: 'Verify code',
  },
  'reset-password': {
    title: 'Set a new password',
    description: 'Choose and confirm your new password.',
    action: 'Reset password',
  },
} as const;

type AuthenticationView = keyof typeof screens;
type PasswordReset = { resetToken: string; password: string };

type AuthenticationProps = {
  brand?: string;
  tagline?: string;
  subtitle?: string;
  initialView?: Exclude<AuthenticationView, 'verify-code' | 'reset-password'>;
  onSignIn: (credentials: SignInCredentials) => void | Promise<void>;
  providers?: readonly SignInProvider[];
  onSignUp: (credentials: SignUpCredentials) => void | Promise<void>;
  onForgotPassword: (email: string) => void | Promise<void>;
  onVerifyResetCode: (request: { email: string; code: string }) => string | Promise<string>;
  onResetPassword: (reset: PasswordReset) => void | Promise<void>;
  className?: string;
};

type RecoveryState = {
  email: string;
  code: string;
  token: string;
  status: 'complete' | 'invalid' | null;
};

const emptyRecovery: RecoveryState = { email: '', code: '', token: '', status: null };

function Authentication({
  brand = 'Northstar',
  tagline = 'See how your product is growing.',
  subtitle = 'Keep product performance and team insights in one workspace.',
  initialView = 'sign-in',
  onSignIn,
  providers = [],
  onSignUp,
  onForgotPassword,
  onVerifyResetCode,
  onResetPassword,
  className,
}: AuthenticationProps) {
  const [view, setView] = useState<AuthenticationView>(initialView);
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ tone: 'error' | 'success'; text: string } | null>(null);
  const [recovery, setRecovery] = useState<RecoveryState>(emptyRecovery);
  const [otpController] = useState(createOTPInputController);

  const screen = screens[view];
  const requestsEmail = view !== 'verify-code' && view !== 'reset-password';
  const requestsPassword = view !== 'forgot-password' && view !== 'verify-code';
  const showProviders = (view === 'sign-in' || view === 'sign-up') && providers.length > 0;

  function navigate(next: AuthenticationView, nextFeedback: typeof feedback = null) {
    setShowPassword(false);
    setFeedback(nextFeedback);
    setRecovery((prev) => ({
      email: next === 'sign-in' || next === 'sign-up' ? '' : prev.email,
      code: '',
      token: next === 'reset-password' ? prev.token : '',
      status: null,
    }));
    setView(next);
  }

  async function runAction(action: () => void | Promise<void>) {
    if (pending) return;
    setPending(true);
    setFeedback(null);
    try {
      await action();
    } catch (err) {
      setFeedback({
        tone: 'error',
        text: err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.',
      });
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const remember = data.get('remember') === 'on';
    const code = String(data.get('code') ?? '');

    if (view === 'verify-code' && !/^\d{6}$/.test(code)) {
      setRecovery((prev) => ({ ...prev, status: 'invalid' }));
      setFeedback({ tone: 'error', text: 'Enter the six-digit reset code.' });
      return;
    }

    if (view === 'reset-password' && password !== data.get('confirmPassword')) {
      setFeedback({ tone: 'error', text: 'The passwords do not match.' });
      return;
    }

    void runAction(async () => {
      switch (view) {
        case 'sign-in':
          await onSignIn({ email, password, remember });
          break;
        case 'sign-up':
          await onSignUp({ name: name || undefined, email, password });
          setFeedback({
            tone: 'success',
            text: 'Account created. Check your inbox if email verification is required.',
          });
          break;
        case 'forgot-password':
          await onForgotPassword(email);
          setRecovery({ email, code: '', token: '', status: null });
          navigate('verify-code');
          break;
        case 'verify-code': {
          try {
            const token = await onVerifyResetCode({ email: recovery.email, code });
            if (!token) throw new Error('Missing reset token');
            setRecovery((prev) => ({ ...prev, token, status: null }));
            navigate('reset-password');
          } catch {
            setRecovery((prev) => ({ ...prev, status: 'invalid' }));
            setFeedback({
              tone: 'error',
              text: 'This code could not be verified. Try again or request a new code.',
            });
            return;
          }
          break;
        }
        case 'reset-password':
          await onResetPassword({ resetToken: recovery.token, password });
          navigate('sign-in', {
            tone: 'success',
            text: 'Password updated. Sign in with your new password.',
          });
          break;
      }
      form.reset();
      setShowPassword(false);
    });
  }

  return (
    <Card className={cn('@container mx-auto h-[38rem] max-w-5xl overflow-hidden', className)}>
      <div className="grid h-full min-h-0 flex-1 min-w-0 gap-1 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <aside className="relative hidden min-w-0 overflow-hidden rounded-lg bg-foreground p-8 text-background dark:border dark:border-border/60 dark:bg-background dark:text-foreground @3xl:flex @3xl:flex-col @3xl:justify-between">
          <style>{`
            @keyframes fluted-ribs {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(28px, 0, 0); }
            }
            @keyframes fluted-bloom {
              0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
              50% { transform: translate3d(4%, -4%, 0) scale(1.08); }
            }
          `}</style>
          {/* Deep bottom-left color bloom fading into dark top-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 bg-[radial-gradient(ellipse_115%_85%_at_16%_96%,color-mix(in_oklch,var(--chart-1)_88%,transparent)_0%,color-mix(in_oklch,var(--chart-2)_52%,transparent)_42%,transparent_76%)] animate-[fluted-bloom_12s_ease-in-out_infinite] motion-reduce:animate-none"
          />
          {/* Animated vertical fluted-glass light ribs (seamless 28px period) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -inset-x-14 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.24)_0px,rgb(255_255_255/0.04)_6px,rgb(0_0_0/0.55)_16px,rgb(0_0_0/0.16)_24px,rgb(255_255_255/0.24)_28px)] mix-blend-overlay [mask-image:linear-gradient(18deg,black_0%,black_48%,transparent_88%)] animate-[fluted-ribs_4.5s_linear_infinite] motion-reduce:animate-none"
          />
          <div className="relative flex items-center gap-2.5 text-sm font-semibold">
            <span className="wrap-anywhere font-mono text-base">{brand}</span>
          </div>
          <div className="relative grid max-w-xs gap-3">
            <p className="text-3xl font-semibold tracking-tight text-background/85 mix-blend-plus-lighter dark:text-foreground/85">
              {tagline}
            </p>
            <p className="text-sm leading-relaxed text-background/60 mix-blend-plus-lighter dark:text-foreground/60">
              {subtitle}
            </p>
          </div>
        </aside>
        <div className="relative flex h-full min-h-0 min-w-0 flex-col overflow-y-auto  p-4 @lg:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_40%,transparent)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_52%_48%_at_100%_0%,black_0%,transparent_100%)]"
          />
          <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex min-w-0 items-center gap-2 text-sm font-semibold @3xl:invisible">
              <span className="wrap-anywhere font-mono text-base">{brand}</span>
            </div>
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={() => navigate(view === 'sign-in' ? 'sign-up' : 'sign-in')}
              disabled={pending}
            >
              {view === 'sign-in' ? 'Create an account' : 'Back to sign in'}
            </Button>
          </header>

          <div className="relative z-10 mx-auto grid w-full max-w-sm flex-1 content-center gap-4 py-6">
            <div className="grid gap-1" aria-live="polite">
              <h2 className="text-2xl font-semibold tracking-tight">{screen.title}</h2>
              <p className="text-sm text-muted-foreground">
                {view === 'verify-code'
                  ? `If an account exists for ${recovery.email}, you’ll receive a six-digit reset code.`
                  : screen.description}
              </p>
            </div>

            {showProviders && (
              <>
                <div className="grid gap-2">
                  {providers.map(({ label, icon, onSignIn: signIn }) => (
                    <Button
                      key={label}
                      type="button"
                      variant="secondary"
                      disabled={pending}
                      onClick={() => void runAction(signIn)}
                    >
                      {icon}
                      {label}
                    </Button>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Separator className="min-w-0 flex-1" />
                  <span>Or continue with email</span>
                  <Separator className="min-w-0 flex-1" />
                </div>
              </>
            )}

            <form
              key={view}
              className="grid gap-3 transition-[opacity,scale,filter] duration-200 ease-out starting:opacity-0 motion-safe:starting:scale-[0.98] motion-safe:starting:blur-[3px] motion-reduce:transition-none"
              onSubmit={handleSubmit}
              aria-busy={pending}
            >
              {view === 'sign-up' && (
                <Field name="name">
                  <FieldLabel>Full name</FieldLabel>
                  <Input
                    name="name"
                    icon={<User />}
                    autoComplete="name"
                    required
                    disabled={pending}
                    placeholder="Maya Lin"
                  />
                </Field>
              )}

              {requestsEmail && (
                <Field name="email">
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    name="email"
                    icon={<Mail />}
                    type="email"
                    autoComplete="username"
                    required
                    disabled={pending}
                    placeholder="you@example.com"
                    defaultValue={view === 'forgot-password' ? recovery.email : undefined}
                  />
                </Field>
              )}

              {view === 'verify-code' && (
                <Field name="code">
                  <FieldLabel>Reset code</FieldLabel>
                  <OTPInput
                    name="code"
                    controller={otpController}
                    value={recovery.code}
                    aria-invalid={recovery.status === 'invalid' || undefined}
                    onValueChange={(code) => {
                      setRecovery((prev) => ({ ...prev, code, status: null }));
                      setFeedback(null);
                    }}
                    onValueCommit={() =>
                      setRecovery((prev) => ({ ...prev, status: 'complete' }))
                    }
                    maxLength={6}
                    pattern="digits"
                    autoComplete="one-time-code"
                    required
                    disabled={pending}
                  >
                    <OTPInputGroup>
                      {[0, 1, 2].map((index) => (
                        <OTPInputSlot key={index} index={index} />
                      ))}
                    </OTPInputGroup>
                    <OTPInputSeparator />
                    <OTPInputGroup>
                      {[3, 4, 5].map((index) => (
                        <OTPInputSlot key={index} index={index} />
                      ))}
                    </OTPInputGroup>
                  </OTPInput>
                </Field>
              )}

              {requestsPassword && (
                <Field name="password">
                  <FieldLabel>{view === 'reset-password' ? 'New password' : 'Password'}</FieldLabel>
                  <InputGroup>
                    <InputGroupItem grow>
                      <Input
                        name="password"
                        icon={<Lock />}
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={view === 'sign-in' ? 'current-password' : 'new-password'}
                        minLength={view === 'sign-in' ? undefined : 8}
                        required
                        disabled={pending}
                      />
                    </InputGroupItem>
                    <InputGroupItem>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-md"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        disabled={pending}
                        onClick={() => setShowPassword((visible) => !visible)}
                      >
                        {showPassword ? (
                          <EyeOff aria-hidden="true" />
                        ) : (
                          <Eye aria-hidden="true" />
                        )}
                      </Button>
                    </InputGroupItem>
                  </InputGroup>
                </Field>
              )}

              {view === 'reset-password' && (
                <Field name="confirmPassword">
                  <FieldLabel>Confirm new password</FieldLabel>
                  <Input
                    name="confirmPassword"
                    icon={<Lock />}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    disabled={pending}
                  />
                </Field>
              )}

              {view === 'sign-in' && (
                <div className="flex items-center justify-between gap-2">
                  <Label className="inline-flex cursor-pointer items-center gap-2 text-sm font-normal text-muted-foreground">
                    <Checkbox size='sm' name="remember" disabled={pending} />
                    Remember me
                  </Label>
                  <Button
                    type="button"
                    size="sm"
                    variant="link"
                    onClick={() => navigate('forgot-password')}
                    disabled={pending}
                  >
                    Forgot password?
                  </Button>
                </div>
              )}

              <Button type="submit" disabled={pending}>
                {pending ? 'Please wait…' : screen.action} <ArrowRight aria-hidden="true" />
              </Button>

              {(view === 'verify-code' || view === 'reset-password') && (
                <Button
                  type="button"
                  size="sm"
                  variant="link"
                  className="justify-self-center"
                  onClick={() => navigate('forgot-password')}
                  disabled={pending}
                >
                  Request another code
                </Button>
              )}
            </form>
          </div>
          {feedback && (
            <Alert
              key={feedback.text}
              variant="accent"
              compact
              tone={feedback.tone}
              className="relative z-10 w-full transition-[opacity,scale,filter] duration-200 ease-out starting:opacity-0 motion-safe:starting:scale-95 motion-safe:starting:blur-[3px] motion-reduce:transition-none"
            >
              <AlertIcon />
              <AlertContent>
                <AlertDescription>{feedback.text}</AlertDescription>
              </AlertContent>
            </Alert>
          )}
        </div>
      </div>
    </Card>
  );
}

export {
  Authentication,
  type AuthenticationProps,
  type AuthenticationView,
  type PasswordReset,
  type SignInCredentials,
  type SignInProvider,
  type SignUpCredentials,
};
