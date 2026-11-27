import { Separator } from '@/components/library/separator';
import { githubUrl } from '@/lib/docs/layout.shared';
import { appName, siteDescription } from '@/lib/docs/shared';
import { siteUrl } from '@/lib/registry/registry';
import { HomeBackground } from './_components/home-background';
import { HomeCta } from './_components/home-cta';
import { HomeFeatures } from './_components/home-features';
import { HomeFooter } from './_components/home-footer';
import { HomeHero } from './_components/home-hero';
import { HomeShowcase } from './_components/home-showcase';
import { HomeThemePreview } from './_components/home-theme-preview';

const homeJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: appName, url: siteUrl.origin, description: siteDescription },
    {
      '@type': 'SoftwareSourceCode',
      name: appName,
      url: siteUrl.origin,
      codeRepository: githubUrl,
      license: 'https://opensource.org/licenses/MIT',
      programmingLanguage: ['TypeScript', 'React', 'CSS'],
    },
  ],
}).replace(/</g, '\\u003c');

function HomePage() {
  return (
    <main className="relative isolate flex flex-1 flex-col overflow-x-clip">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Static JSON-LD structured data with `<` escaped.
        dangerouslySetInnerHTML={{ __html: homeJsonLd }}
      />
      <HomeBackground />

      <section className="mx-auto grid w-full max-w-[100rem] items-center gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:px-12">
        <HomeHero />
        <div className="hidden min-w-0 md:block md:min-h-[35rem] xl:min-h-[41rem]">
          <HomeThemePreview>
            <HomeShowcase />
          </HomeThemePreview>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <Separator />
        <HomeFeatures />
        <Separator />
        <HomeCta />
        <Separator />
        <HomeFooter />
      </div>
    </main>
  );
}

export default HomePage;
