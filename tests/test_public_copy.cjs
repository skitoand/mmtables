const assert = require("node:assert/strict");
const vm = require("node:vm");
const source = require("node:fs").readFileSync("app.js", "utf8");
const ctx = vm.createContext({
  window: { location: { origin: "https://example.test", search: "" } },
  URL, URLSearchParams, guestPublicView: false, currentSheetId: 7,
  currentDocumentId: "aaaaaaaaaaaa", currentUser: null,
  showHint() {}, navigator: { clipboard: { writeText: url => { ctx.copied = url; } } },
  getShareModalDocumentId: () => ctx.currentDocumentId
});
vm.runInContext(source.match(/const DOC_ID_PATTERN = .+;/)[0], ctx);
for (const name of ["getDocumentShareUrl", "buildDocumentPath", "openDocumentRoute", "copyDocumentShareUrl", "getShareModalCopyUrl", "parseAppRoute"]) {
  vm.runInContext(source.match(new RegExp("(?:async )?function " + name + "\\([\\s\\S]*?\\n}"))[0], ctx);
}
(async () => {
  await ctx.copyDocumentShareUrl();
  assert.equal(ctx.copied, "https://example.test/aaaaaaaaaaaa/7");
  assert.equal(ctx.copied, ctx.getShareModalCopyUrl());
  const route = ctx.parseAppRoute(new URL(ctx.copied).pathname);
  assert.equal(route.mode, "document");
  assert.equal(route.sheetId, 7);
  assert.equal(route.docId, ctx.currentDocumentId);
  ctx.openSharedDocument = (id, sheet) => [id, sheet];
  assert.deepEqual(ctx.openDocumentRoute(route), [ctx.currentDocumentId, 7]);
  ctx.currentUser = { email: "editor@example.test" };
  ctx.openDocumentById = (id, options) => [id, options.sheetId, options.mode];
  assert.deepEqual(ctx.openDocumentRoute(route), [ctx.currentDocumentId, 7, "auto"]);
  ctx.currentSheetId = 1;
  await ctx.copyDocumentShareUrl();
  assert.equal(ctx.copied, "https://example.test/aaaaaaaaaaaa");
  assert.equal(ctx.copied, ctx.getShareModalCopyUrl());
  assert.equal(ctx.parseAppRoute("/aaaaaaaaaaaa").sheetId, 1);
  assert.equal(ctx.parseAppRoute("/d/aaaaaaaaaaaa/7").sheetId, 7);
  assert.equal(ctx.parseAppRoute("/d/aaaaaaaaaaaa/1").sheetId, 1);
  ctx.getShareModalDocumentId = () => "bbbbbbbbbbbb";
  assert.equal(ctx.getShareModalCopyUrl(), "https://example.test/bbbbbbbbbbbb");
})();
