import Document, { Html, Head, Main, NextScript } from 'next/document'

export default class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-D3NGNJL9XZ`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3NGNJL9XZ', {
            page_path: window.location.pathname,
          });
        `,
          }}
        />
        <link href="https://domaingenerator.app/assets/css/style.css" rel="stylesheet" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
