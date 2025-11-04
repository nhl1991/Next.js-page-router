import { Html, Head, Main, NextScript } from "next/document";

/**
 * _document is only rendered on the server, so event handlers like onClick cannot be used in this file.
 * <Html>, <Head />, <Main /> and <NextScript /> are required for the page to be properly rendered.
 */

export default function Document() {
  return (
    <Html lang="en">
      {/**
       * The <Head /> component used in _document is not the same as next/head. 
       * The <Head /> component used here should only be used for any <head> code that is common for all pages. 
       * For all other cases, such as <title> tags, we recommend using next/head in your pages or components. 
      */}
      <Head />

      <body className="antialiased">
        {/**
         * React components outside of <Main /> will not be initialized by the browser. 
         * Do not add application logic here or custom CSS (like styled-jsx). 
         * If you need shared components in all your pages (like a menu or a toolbar), read Layouts instead.
         */}
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

/**
 * Document currently does not support Next.js Data Fetching methods like getStaticProps or getServerSideProps.
 */
