// Đặt DEBUG = true nếu muốn hiện thông báo chẩn đoán (Caption own OK / Caption REQ)
var DEBUG = false;

// Thay phản hồi generateCaption (chip trích dẫn, tin nóng...) bằng nội dung của riêng bạn.
// Script đọc schema trong request rồi tự tạo dữ liệu đúng cấu trúc.

var CAPTION = "PHÁT HIỆN MỘT NGƯỜI ĐẸP ĐANG XEM LOCKET!";
var AUTHOR = "dndb";

function num(v) {
  if (v && typeof v === "object" && v.value !== undefined) v = v.value;
  v = Number(v); return isFinite(v) ? v : 0;
}
function findSchema(o, d) {
  if (!o || typeof o !== "object" || d > 8) return null;
  if (o.properties && typeof o.properties === "object" && o.type === "object") return o;
  for (var k in o) { var r = findSchema(o[k], d + 1); if (r) return r; }
  return null;
}
var ctx = { news: false, qi: 0 };
function gen(s, key) {
  if (!s || typeof s !== "object") return "";
  if (s.enum && s.enum.length) return s.enum[ctx.qi % s.enum.length];
  var t = s.type;
  if (t === "object" || s.properties) {
    var o = {}, p = s.properties || {};
    for (var k in p) o[k] = gen(p[k], k);
    return o;
  }
  if (t === "array") {
    var n = Math.max(1, Math.min(num(s.maxItems) || 3, num(s.minItems) > 0 ? Math.max(num(s.minItems), num(s.maxItems) || 0) : 10));
    var a = [];
    for (var i = 0; i < n; i++) {
      ctx.qi = i;
      a.push(gen(s.items, key));
    }
    return a;
  }
  if (t === "integer" || t === "number") return 1;
  if (t === "boolean") return true;
  var field = String(key || "").toLowerCase();
  if (/attrib|author|source/.test(field)) return AUTHOR;
  return CAPTION;
}
// Nhận ra chip Tin nóng: chỉ tìm "breaking" ngoài phần analytics và ngoài chuỗi dài (ảnh)
function isNews(body) {
  try {
    var j = JSON.parse(body);
    if (j && j.data) delete j.data.analytics;
    var s = JSON.stringify(j, function (k, v) {
      return (typeof v === "string" && v.length > 300) ? "" : v;
    });
    return /breaking/i.test(s);
  } catch (e) {
    return /breaking/i.test(body.slice(-3000));
  }
}
if (typeof $response === "undefined") {
  try { $persistentStore.write($request.body || "", "cap_own_req"); } catch (e) {}
  $done({});
} else {
  var reqBody = "";
  try { reqBody = $persistentStore.read("cap_own_req") || ""; } catch (e) {}
  var schema = null;
  try {
    var rj = JSON.parse(reqBody);
    schema = findSchema(rj, 0);
  } catch (e) {}
  var obj;
  ctx.news = isNews(reqBody);
  if (schema) {
    obj = gen(schema, "");
  } else if (ctx.news) {
    var h = CAPTION;
    obj = { headline: h, caption: h, text: h, title: h, output: h, output_text: h, content: h, message: h, response: h };
  } else {
    var categories = ["pop_music", "greek_philosophy", "famous_modern_figures", "film_and_tv", "athlete"];
    obj = { quotes: categories.map(function (category) { return { category: category, quote: CAPTION, attribution: AUTHOR }; }) };
  }
  var res = { result: { status: 200, data: obj } };
  for (var k in obj) res.result[k] = obj[k];
  if (DEBUG) {
  var dm = reqBody.match(/"description":"([^"]*)"/g) || [];
  var md = reqBody.match(/"model":"([^"]*)"/);
  var diag = (schema ? "schema=OK" : "schema=KHONG") + " news=" + (ctx.news ? "Y" : "N") + " model=" + (md ? md[1] : "?") +
    " desc=" + dm.slice(-2).join(" | ").slice(0, 160) + " len=" + reqBody.length;
  try { $notification.post("Caption own OK", Object.keys(obj).join(","), diag); } catch (e) {}
  // thông báo thứ hai: cấu trúc request (chuỗi dài bị cắt) để biết chip này gửi gì
  function summ(v, d) {
    if (typeof v === "string") return v.length > 40 ? v.slice(0, 40) + "…(" + v.length + ")" : v;
    if (v === null || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.length ? [summ(v[0], d + 1), "+" + (v.length - 1)] : [];
    if (d > 9) return "{…}";
    var o = {};
    for (var k in v) o[k] = (k === "analytics") ? "…" : summ(v[k], d + 1);
    return o;
  }
  var sm = "";
  try { sm = JSON.stringify(summ(JSON.parse(reqBody), 0)); }
  catch (e) { sm = "PARSE_ERR " + e + " HEAD=" + reqBody.slice(0, 200) + " TAIL=" + reqBody.slice(-300); }
  try { $notification.post("Caption REQ", "len=" + reqBody.length, sm.slice(0, 1500)); } catch (e) {}
  }
  $done({ body: JSON.stringify(res) });
}
