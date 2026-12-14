// Exports six pages of the active InDesign document to tools/pages/p1..p6.jpg
// p1-p3 = outside spread (flap, back, cover), p4-p6 = inside spread.
var FIRST = 19;
var d = app.activeDocument;
var dir = new Folder(File($.fileName).parent.fsName + "/pages");
if (!dir.exists) dir.create();
var p = app.jpegExportPreferences;
p.jpegExportRange = ExportRangeOrAllPages.EXPORT_RANGE;
p.exportingSpread = false;
p.exportResolution = 200;
p.jpegQuality = JPEGOptionsQuality.MAXIMUM;
p.jpegColorSpace = JpegColorSpaceEnum.RGB;
p.useDocumentBleeds = false;
p.antiAlias = true;
p.simulateOverprint = false;
var out = [d.name + " pages=" + d.pages.length + " modified=" + d.modified];
for (var n = 0; n < 6; n++) {
  p.pageString = String(FIRST + n);
  var f = new File(dir.fsName + "/p" + (n + 1) + ".jpg");
  d.exportFile(ExportFormat.JPG, f, false);
  var pg = d.pages.itemByName(String(FIRST + n));
  out.push((f.exists ? "ok " : "MISSING ") + (FIRST + n) + " w=" + Math.round((pg.bounds[3] - pg.bounds[1]) * 10) / 10);
}
out.join("\n");
