'use client';

import {
  Popover,
  PopoverAction,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverList,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import {
  CaretRightIcon,
  FormFieldsIcon,
  GuideBookIcon,
  RocketIcon,
  SparkleIcon,
} from '@/components/library/soft-icons';

const helpLinks = [
  { href: '/docs', label: 'Get started', icon: RocketIcon },
  { href: '/docs/components/button', label: 'Component guides', icon: GuideBookIcon },
  { href: '/docs/components/select', label: 'Explore form controls', icon: FormFieldsIcon },
];

function PopoverSupportDemo() {
  return (
    <Popover>
      <PopoverTrigger>Help</PopoverTrigger>
      <PopoverContent side="top" align="end">
        <PopoverHeader separator>
          <PopoverTitle className="flex items-center gap-2">
            <SparkleIcon aria-hidden="true" className="size-4 text-primary" />
            How can we help?
          </PopoverTitle>
          <PopoverClose aria-label="Close help" />
          <PopoverDescription>A little guidance, when you need it.</PopoverDescription>
        </PopoverHeader>
        <PopoverBody>
          <nav aria-label="Help resources">
            <PopoverList>
              {helpLinks.map((link) => (
                <PopoverAction key={link.href} render={<a href={link.href} />}>
                  <link.icon aria-hidden="true" />
                  <span className="flex-1">{link.label}</span>
                  <CaretRightIcon
                    aria-hidden="true"
                    className="text-muted-foreground rtl:rotate-180"
                  />
                </PopoverAction>
              ))}
            </PopoverList>
          </nav>
        </PopoverBody>
        <PopoverFooter>
          <span className="text-xs text-muted-foreground">Short answers. Thoughtful details.</span>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  );
}

export { PopoverSupportDemo };
