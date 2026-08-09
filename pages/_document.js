import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Netlify Identity: lets invite/login links from the /admin CMS
            redirect correctly from any page on the site. */}
        <script src="https://identity.netlify.com/v1/netlify-identity-widget.js" defer />
      </Head>
      <body>
        <Main />
        <NextScript />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function () {
                if (window.netlifyIdentity) {
                  window.netlifyIdentity.on('init', function (user) {
                    if (!user) {
                      window.netlifyIdentity.on('login', function () {
                        document.location.href = '/admin/';
                      });
                    }
                  });
                }
              });
            `,
          }}
        />
      </body>
    </Html>
  );
}
