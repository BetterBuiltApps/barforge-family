// Sends every barforge.app URL to the same path on barforgeweightlifting.com.
// GitHub Pages cannot send HTTP 301s, so this is a script that keeps the path, query and #fragment,
// backed by a meta refresh and a visible link in index.html and 404.html.
(function () {
  var p = location.pathname.replace(/\/index\.html$/, '/');
  location.replace('https://barforgeweightlifting.com' + p + location.search + location.hash);
})();
