"use client";

import { useStoreData } from "./StoreData";
import { Price } from "./Price";

/** The real delivery prices, shown in the cart so nothing new appears at checkout. */
export default function DeliveryFeeNote({ free, className }: { free: boolean; className?: string }) {
  const { settings } = useStoreData();
  if (free) return <p className={className}>Delivery is free on this order.</p>;
  return (
    <p className={className}>
      Delivery: park pickup <strong><Price kobo={settings.parkPickupFeeKobo} /></strong> or home delivery <strong><Price kobo={settings.homeDeliveryFeeKobo} /></strong>. You choose at checkout.
    </p>
  );
}
