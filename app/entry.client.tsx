import { HydratedRouter } from "react-router/dom";
import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>
  );
});

if ("serviceWorker" in navigator) {
  void navigator.serviceWorker.register("/entry.worker.js", { scope: "/", type: "classic", updateViaCache: "none" }).catch(console.error);
}
