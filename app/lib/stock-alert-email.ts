import { BLUE, BODY, DEEP, FONT, INK, LINE, MUTED, NEON, esc } from "./emails";
import type { StockWarning } from "./stock";

/** The email the shop owner gets when a product's count falls to its warning level or runs out. */
export function renderStockAlert(warnings: StockWarning[], siteUrl: string, brandName: string) {
  const site = siteUrl.replace(/\/$/, "");
  const out = warnings.filter((w) => w.stock === 0);
  const headline = out.length === warnings.length
    ? `${warnings.length === 1 ? esc(warnings[0].name) + " has" : `${warnings.length} products have`} sold out`
    : `${warnings.length === 1 ? esc(warnings[0].name) + " is" : `${warnings.length} products are`} running low`;
  const rows = warnings.map((w) => `<tr>
      <td style="padding:12px 0;border-bottom:1px solid ${LINE};font-size:15px;color:${INK}"><strong>${esc(w.name)}</strong><div style="margin-top:2px;font-size:13px;color:${MUTED}">You asked to be told at ${w.lowStockAt} left</div></td>
      <td style="padding:12px 0;border-bottom:1px solid ${LINE};text-align:right;font-size:15px;font-weight:800;color:${w.stock === 0 ? "#b42318" : INK};white-space:nowrap">${w.stock === 0 ? "Sold out" : `${w.stock} left`}</td></tr>`).join("");

  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
    <tr><td style="background:${DEEP};padding:18px 28px;color:#ffffff;font-size:14px;font-weight:700"><span style="color:${NEON}">Stock</span> &middot; ${esc(brandName)}</td></tr>
    <tr><td style="padding:28px">
      <div style="font-size:26px;line-height:1.15;font-weight:900;letter-spacing:-.02em;color:${INK}">${headline}</div>
      <table role="presentation" width="100%" style="margin-top:14px">${rows}</table>
      <div style="margin-top:18px;font-size:15px;line-height:1.6">When new stock comes in, open Stock in the admin and press Add stock. ${out.length ? "Sold out products show as sold out on the site until then, and shoppers can ask to be told when they are back." : ""}</div>
      <div style="margin-top:16px"><a href="${esc(site)}/admin#stock" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${BLUE};color:#ffffff;font-weight:800;font-size:14px;text-decoration:none">Open stock in admin</a></div>
    </td></tr>
  </table></td></tr></table></body></html>`;

  const text = [
    headline.replace(/&#39;/g, "'").replace(/&amp;/g, "&"),
    ...warnings.map((w) => `- ${w.name}: ${w.stock === 0 ? "sold out" : `${w.stock} left`}`),
    `Open stock in admin: ${site}/admin#stock`,
  ].join("\n");
  return { subject: headline.replace(/&#39;/g, "'").replace(/&amp;/g, "&"), html, text };
}
