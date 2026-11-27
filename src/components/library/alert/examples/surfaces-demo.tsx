import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/library/alert';

function AlertSurfacesDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-4 lg:grid-cols-3">
      {(['outline', 'soft', 'accent'] as const).map((variant) => (
        <Alert key={variant} variant={variant} tone="success" role="presentation">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>
              {variant === 'outline'
                ? 'Quiet and clear'
                : variant === 'soft'
                  ? 'A softer signal'
                  : 'A little color, in balance'}
            </AlertTitle>
            <AlertDescription>Your workspace is up to date.</AlertDescription>
          </AlertContent>
        </Alert>
      ))}
    </div>
  );
}

export { AlertSurfacesDemo };
