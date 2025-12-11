import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="SENTRY - Precision. Awareness. Control. Advanced tactical awareness system for autonomous environments." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="SENTRY - Tactical Awareness System" />
        <meta property="og:description" content="Advanced tactical awareness system engineered for autonomous environments." />
        <meta property="og:type" content="website" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%23050507' width='100' height='100'/><circle cx='50' cy='50' r='30' fill='none' stroke='%23F8B73A' stroke-width='2'/><circle cx='50' cy='50' r='15' fill='none' stroke='%23F8B73A' stroke-width='1'/><circle cx='50' cy='50' r='3' fill='%23F8B73A'/></svg>" />
      </Head>
      <body className="bg-midnight-900 text-chrome">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
