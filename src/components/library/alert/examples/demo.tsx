import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';

function AlertDemo() {
  return (
    <div className="w-full max-w-xl space-y-4">
      {(
        [
          {
            tone: 'success',
            title: 'Payment processed',
            description: 'Your receipt is ready. Reference #14402.',
          },
          {
            tone: 'warning',
            title: 'Connection interrupted',
            description: 'Your changes are saved locally. Reconnect to sync them.',
          },
          {
            tone: 'info',
            title: 'A fresh update is ready',
            description: 'Install the latest version when you’re ready.',
          },
          {
            tone: 'error',
            title: 'We couldn’t complete the request',
            description: 'Your data is safe. Please try again in a moment.',
          },
        ] as const
      ).map(({ tone, title, description }) => (
        <Alert key={tone} tone={tone} role="presentation">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription>{description}</AlertDescription>
          </AlertContent>
        </Alert>
      ))}
    </div>
  );
}

export { AlertDemo };
