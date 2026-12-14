const assert = require("node:assert/strict");
const vm = require("node:vm");
const source = require("node:fs").readFileSync("app.js", "utf8");
const ctx = vm.createContext({
  window: { location: { origin: "https://example.test", search: "" } },
  URL, URLSearchParams, guestPublicView: false, currentSheetId: 7,
  currentDocumentId: "aaaaaaaaaaaa", canManagePublicLinkCurrentDocument: () => true,
  showHint() {}, navigator: { clipboard: { writeText: url => { ctx.copied = url; } } },
  getShareModalDocumentId: () => ctx.currentDocumentId
});
vm.runInContext(source.match(/const DOC_ID_PATTERN = .+;/)[0], ctx);
for (const name of ["getDocumentShareUrl", "buildDocumentPath", "publicSheetUrl", "copyDocumentShareUrl", "getShareModalCopyUrl", "parseAppRoute"]) {
  vm.runInContext(source.match(new RegExp("(?:async )?function " + name + "\\([\\s\\S]*?\\n}"))[0], ctx);
}
(async () => {
  ctx.sharePublicLinkInfo = { enabled: true, url: "https://example.test/p/bbbbbbbbbbbb" };
  ctx.fetchJson = async path => {
    assert.equal(path, "/api/docs/aaaaaaaaaaaa/public-link");
    return { publicLink: ctx.sharePublicLinkInfo };
  };
  await ctx.copyDocumentShareUrl();
  assert.equal(ctx.copied, "https://example.test/p/bbbbbbbbbbbb?sheet=7");
  assert.equal(ctx.copied, ctx.getShareModalCopyUrl());
  const link = new URL(ctx.copied);
  ctx.window.location.search = link.search;
  const route = ctx.parseAppRoute(link.pathname);
  assert.equal(route.mode, "public");
  assert.equal(route.sheetId, 7);
  assert.equal(route.token, "bbbbbbbbbbbb");
  ctx.sharePublicLinkInfo = { enabled: false };
  await ctx.copyDocumentShareUrl();
  assert.equal(ctx.copied, "https://example.test/d/aaaaaaaaaaaa/7");
  ctx.copied = null;
  ctx.fetchJson = async () => { throw Error("offline"); };
  await ctx.copyDocumentShareUrl();
  assert.equal(ctx.copied, null);
  ctx.canManagePublicLinkCurrentDocument = () => false;
  await ctx.copyDocumentShareUrl();
  assert.equal(ctx.copied, "https://example.test/d/aaaaaaaaaaaa/7");
})();
