import '@mantine/core/styles.css';

import classes from './layout.module.css';

import type { Metadata, Viewport } from 'next';

import {
  ColorSchemeScript,
  Container,
  mantineHtmlProps,
  MantineProvider,
} from '@mantine/core';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { Footer, Header, StoryblokProvider } from '#components';
import { COMPANY_NAME } from '#constants';
import { theme } from '#theme';

export const metadata: Metadata = {
  description:
    'Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia amet neque consectetur harum incidunt, ipsam odit sed architecto laboriosam odio doloremque, earum eveniet, totam dolorem ab accusantium fugiat quia ad.',
  robots: {
    follow: false,
    index: false,
  },
  title: {
    default: COMPANY_NAME,
    template: `%s | ${COMPANY_NAME}`,
  },
};

export const viewport: Viewport = {
  initialScale: 1,
  minimumScale: 1,
  width: 'device-width',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html {...mantineHtmlProps} lang="en">
      <head>
        <link
          crossOrigin="anonymous"
          href="https://a.storyblok.com"
          rel="preconnect"
        />
        <link
          crossOrigin="anonymous"
          href="https://a.storyblok.com"
          rel="dns-prefetch"
        />
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider theme={theme}>
          <StoryblokProvider>
            <div className={classes.layout}>
              <Header className={classes.header} />

              <main className={classes.main}>
                <Container size="md">{children}</Container>
              </main>

              <Footer className={classes.footer} />
            </div>
          </StoryblokProvider>
        </MantineProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
