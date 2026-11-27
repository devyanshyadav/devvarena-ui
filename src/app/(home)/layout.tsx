import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { baseOptions } from '@/lib/docs/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()} themeSwitch={{ component: <ThemeToggle /> }}>
      {children}
    </HomeLayout>
  );
}
