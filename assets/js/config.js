/* Marine Bionics site settings. Leave blank until set up.
   waitlistEndpoint: a URL that accepts a POST of the form (field "email") and returns 2xx on success,
     e.g. Formspree "https://formspree.io/f/XXXXXXX". For Klaviyo or Shopify see README "Waitlist form".
     While blank, the form tells visitors the waitlist is not open yet. It never shows a fake success.
   ga4Id: Google Analytics 4 measurement ID ("G-XXXXXXX"). While blank, no analytics or cookie banner load.
     When set, nothing loads until the visitor clicks "Allow analytics"; Global Privacy Control is honoured. */
window.MB_CONFIG = {
  waitlistEndpoint: "",
  ga4Id: ""
};
