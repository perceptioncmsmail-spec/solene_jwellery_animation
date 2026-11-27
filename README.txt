SOLÈNE — Fine Diamonds · scroll-animated luxury jewellery site
==============================================================

Open it
  Serve the folder over HTTP (the scroll film loads image frames, so file:// will not work in every browser):
    cd solene-site && python3 -m http.server 8080   ->  http://localhost:8080
  Or upload the folder to any static host / your WordPress theme.

Structure
  index.html                 all sections
  assets/css/style.css       theme (emerald / black / champagne gold), responsive
  assets/js/app.js           Lenis smooth scroll + GSAP ScrollTrigger animations, film engine, bag
  assets/vendor/             gsap 3.12.5, ScrollTrigger, lenis (local copies, no CDN)
  assets/fonts/              Cormorant Garamond + Manrope (woff2, self-hosted)
  assets/img/                product + editorial photography (WebP)
  assets/seq/hero-d|hero-m  hero diamond sequence
  assets/seq/d, assets/seq/m 411-frame scroll film (desktop 1600x900, mobile 720x960)

Hero — "Turn the stone"
  - A real 3D-looking round brilliant rotates as you scroll (seamless 360° loop, auto-turns slowly when idle),
    framed by a rotating jeweller's loupe ring and a live rotation counter.
  - Keep scrolling and the camera dives into the table facet -> "Light, perfected." -> soft gold flash into the page.
  - 209 frames: assets/seq/hero-d (1600x900) and hero-m (720x720 square, phones & portrait tablets).
  - data-a (rotation frames) / data-b (push-in frames) on #heroCv.

The Atelier film (diamond making -> setting -> on the finger)
  - Canvas image sequence scrubbed by scroll, never <video>, so it cannot stutter on seek.
  - Frames load coarse-to-fine (every 24th, 12th, 6th, 3rd, then all), 6 in parallel, decoded off
    the main thread (img.decode) before they are drawn. The playhead eases toward the scroll
    position each frame, so wheel or trackpad input never makes it jump.
  - 5 chapters with holds: Origin, The Cut, Brilliance, The Setting, Forever. The rail is clickable.
  - Change frame count/keyframes via data-n / data-k on #filmCv.
  - Data-saver / 2G visitors load every 2nd frame.

WooCommerce port
  - Product data lives in the P object at the top of app.js -> map to WC products.
  - addToBag() -> POST /wp-json/wc/store/v1/cart/add-item { id, quantity }.
  - Appointment form -> Contact Form 7 / WPForms endpoint.
