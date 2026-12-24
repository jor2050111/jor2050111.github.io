// Tests for the forwarding page's one decision: where an old link goes.
// Run: node --test scripts/tests/forwarder.test.js
const test = require("node:test");
const assert = require("node:assert");
const { forwardTarget } = require("../forwarder.js");

const OLD = "jor2050111.github.io";

test("book path keeps its path", () => {
  assert.equal(
    forwardTarget(OLD, "/cis137/chapters/chapter-01/", "", ""),
    "https://pciti.github.io/cis137/chapters/chapter-01/"
  );
});

test("query and fragment survive", () => {
  assert.equal(
    forwardTarget(OLD, "/cis137/glossary/", "?q=1", "#token"),
    "https://pciti.github.io/cis137/glossary/?q=1#token"
  );
});

test("root path", () => {
  assert.equal(forwardTarget(OLD, "/", "", ""), "https://pciti.github.io/");
});

test("encoded path is left as it is", () => {
  assert.equal(
    forwardTarget(OLD, "/cis137/a%20b/", "", ""),
    "https://pciti.github.io/cis137/a%20b/"
  );
});

test("no forward off the old host", () => {
  assert.equal(forwardTarget("pciti.github.io", "/nope/", "", ""), null);
  assert.equal(forwardTarget("localhost", "/nope/", "", ""), null);
});
