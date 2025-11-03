import { Html, Head, Main, NextScript } from "next/document";

// Custom Document component for server-side rendering
// This component is used to augment the application's HTML and head tags.


export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
