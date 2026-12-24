// Where an old link goes.
//
// Why this exists: GitHub Pages cannot redirect on the server, and a book
// that moves to the pciti organization stops answering at its old address.
// The old host serves 404.html for every such path, and 404.html asks this
// function where to send the reader. The same two files also sit on the new
// host, so the function answers null anywhere but the old host. That is
// what keeps a missing page on the new host from forwarding to itself.
(function (root) {
  var OLD_HOST = "jor2050111.github.io";
  var NEW_ORIGIN = "https://pciti.github.io";

  // The path, query, and fragment pass through untouched, so a link to a
  // section of a chapter still lands on that section.
  function forwardTarget(host, pathname, search, hash) {
    if (host !== OLD_HOST) {
      return null;
    }
    return NEW_ORIGIN + (pathname || "/") + (search || "") + (hash || "");
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { forwardTarget: forwardTarget };
  } else {
    root.forwardTarget = forwardTarget;
  }
})(typeof window !== "undefined" ? window : this);
