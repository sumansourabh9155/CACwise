import Script from "next/script";
import { site } from "../site";
import ClickTracker from "./ClickTracker";

const GTM = /^GTM-[A-Z0-9]+$/i;
const GA = /^G-[A-Z0-9]+$/i;

/**
 * Loads Google Tag Manager (preferred) or plain Google Analytics 4. Renders nothing without an ID.
 * IDs: NEXT_PUBLIC_GTM_ID / NEXT_PUBLIC_GA_ID, or the defaults in app/site.ts.
 */
export default function Analytics() {
  const gtm = process.env.NEXT_PUBLIC_GTM_ID || site.gtmId;
  const ga = process.env.NEXT_PUBLIC_GA_ID;

  if (gtm && GTM.test(gtm)) {
    return (
      <>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtm}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <ClickTracker />
      </>
    );
  }

  if (ga && GA.test(ga)) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}
        </Script>
        <ClickTracker />
      </>
    );
  }
  return null;
}
