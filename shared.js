// Shared helpers used by both the main app (app.js) and the popup (popup.js).
// Loaded before either script; keep this file dependency-free.
function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[ch]));
}
function symbolLabel(symbol) {
    return String(symbol || "").replace(/USDT$/, "");
}
function formatPct(pct) {
    if (pct == null || Number.isNaN(pct)) return "—";
    const n = Number(pct);
    return n >= 0 ? `+${n.toFixed(2)}%` : `${n.toFixed(2)}%`;
}
function normalizeBinanceSymbol(input) {
    const s = String(input || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!s) return "";
    if (s.endsWith("USDT")) return s;
    return `${s}USDT`;
}
async function mapInChunks(items, chunkSize, fn) {
    const results = [];
    for (let i = 0; i < items.length; i += chunkSize) {
        const chunk = items.slice(i, i + chunkSize);
        const chunkResults = await Promise.all(chunk.map(fn));
        results.push(...chunkResults);
    }
    return results;
}
if (typeof module !== "undefined" && module.exports) {
    module.exports = { escapeHtml, symbolLabel, formatPct, normalizeBinanceSymbol, mapInChunks };
}
