import { sendEmail } from "./emails";
import { renderOwnerAlert } from "./owner-alert-email";
import type { Order } from "./orders";
import type { StoreSettings } from "./settings";

/** Tells the shop owner a paid order has arrived, so it is never missed. Skipped quietly if email is not set up. */
export async function alertOwner(order: Order, settings: StoreSettings, siteUrl: string) {
  const mail = renderOwnerAlert(order, siteUrl, settings.brand.name);
  await sendEmail(settings.supportEmail, mail.subject, mail.html, mail.text);
}
