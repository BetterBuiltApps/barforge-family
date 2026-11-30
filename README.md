# barforge.app redirect

Every URL on barforge.app redirects to the same path on https://barforgeweightlifting.com/ (`redirect.js`, with a meta
refresh and a visible link as fallback, in `index.html` and `404.html`). The head carries the same title, description,
icons, manifest and Open Graph and Twitter tags as barforgeweightlifting.com. Deploy: GitHub Pages from `main` (root),
custom domain `barforge.app`, Enforce HTTPS. The mailbox contact@barforge.app is separate (registrar email forwarding),
so leave DNS alone.
