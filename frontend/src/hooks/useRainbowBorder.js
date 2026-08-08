import { useEffect } from "react";

/**
 * useRainbowBorder
 * Attaches a mousemove listener to all elements with class `.rainbow-card`.
 * Tracks the cursor position relative to each card and sets CSS custom
 * properties: --rainbow-x, --rainbow-y, --rainbow-angle
 * These are consumed by the .rainbow-card::before pseudo-element in global.css
 * to create a live conic-gradient rainbow border that follows the cursor.
 */
export default function useRainbowBorder() {
  useEffect(() => {
    const update = (e) => {
      const cards = document.querySelectorAll(".rainbow-card");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        // Position relative to card (0-100%)
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        // Angle from center of card to cursor
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 180;

        card.style.setProperty("--rainbow-x", `${x}%`);
        card.style.setProperty("--rainbow-y", `${y}%`);
        card.style.setProperty("--rainbow-angle", `${angle}deg`);
      });
    };

    window.addEventListener("mousemove", update, { passive: true });
    return () => window.removeEventListener("mousemove", update);
  }, []);
}
