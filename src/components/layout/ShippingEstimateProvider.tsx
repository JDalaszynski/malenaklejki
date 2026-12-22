"use client";

import { createContext, useContext } from "react";

import {
  DEFAULT_SHIPPING_ESTIMATE_SETTINGS,
  type PublicShippingEstimateSettings,
} from "@/lib/settings/shippingEstimate";

const ShippingEstimateContext = createContext<PublicShippingEstimateSettings>(
  DEFAULT_SHIPPING_ESTIMATE_SETTINGS
);

/** Ustawienia terminu wysyłki z panelu — dla komponentów w przeglądarce. */
export function ShippingEstimateProvider({
  settings,
  children,
}: {
  /** `never` zatrzymuje kompilację, gdy ktoś poda tu pełne ustawienia z bazy. */
  settings: PublicShippingEstimateSettings & { updatedBy?: never };
  children: React.ReactNode;
}) {
  return (
    <ShippingEstimateContext.Provider value={settings}>{children}</ShippingEstimateContext.Provider>
  );
}

export function useShippingEstimateSettings(): PublicShippingEstimateSettings {
  return useContext(ShippingEstimateContext);
}
