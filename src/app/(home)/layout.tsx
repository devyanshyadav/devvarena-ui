import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { baseOptions } from '@/lib/docs/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  const base = baseOptions();
  return (
    <HomeLayout {...base} slots={{ ...base.slots, themeSwitch: ThemeToggle }}>
      {children}
    </HomeLayout>
  );
}
