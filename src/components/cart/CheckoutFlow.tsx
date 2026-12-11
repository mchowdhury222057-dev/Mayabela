"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useShopUI, type CheckoutView } from "@/context/ShopUIContext";
import { CheckoutForm } from "./CheckoutModal";
import { OrderConfirmation } from "./OrderConfirmation";

/** Hosts the checkout form and the demo confirmation inside one dialog. */
export function CheckoutFlow() {
  const { checkout, closeCheckout } = useShopUI();
  // Keep showing the last open view while the dialog animates out.
  const [shown, setShown] = useState<CheckoutView>(checkout);
  if (checkout.step !== "closed" && checkout !== shown) {
    setShown(checkout);
  }

  const confirmed = shown.step === "confirmed";

  return (
    <Modal
      open={checkout.step !== "closed"}
      onClose={closeCheckout}
      labelledBy={confirmed ? "confirmation-title" : "checkout-title"}
      describedBy={confirmed ? undefined : "checkout-desc"}
      size={confirmed ? "lg" : "xl"}
    >
      {shown.step === "confirmed" ? (
        <OrderConfirmation key={shown.order.reference} order={shown.order} onClose={closeCheckout} />
      ) : (
        <CheckoutForm onClose={closeCheckout} />
      )}
    </Modal>
  );
}
