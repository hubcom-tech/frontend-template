import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function RequireLoginButton({ className, text }: { className?: string; text?: string }) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const isLoggedIn = false; // Placeholder logic

  if (isLoggedIn) return <></>;
  return (
    <Button
      onClick={() => {
        router.push('/login' + `?returnUrl=${encodeURIComponent(pathname)}`);
      }}
      className={cn('w-full', className)}
      variant="default"
    >
      {text || t('Login to view')}
    </Button>
  );
}
