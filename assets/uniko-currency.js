(function () {
  const STORAGE_KEY = "uniko_payment_currency";
  const ALLOWED = new Set(["USD", "XOF", "EUR", "MAD"]);

  const priceGuide = (() => {
    const el = document.getElementById("uniko-price-guide");
    if (!el) return {};
    try {
      return JSON.parse(el.textContent);
    } catch {
      return {};
    }
  })();

  const get = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return ALLOWED.has(saved) ? saved : "USD";
  };

  const formatMoney = (amount, currency) => {
    const n = Number(amount);
    if (Number.isNaN(n)) return "";
    switch (currency) {
      case "XOF":
        return `${Math.round(n).toLocaleString("fr-FR")} Fcfa`;
      case "EUR":
        return `${n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}€`;
      case "MAD":
        return `${Math.round(n)} Dh`;
      default:
        return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
  };

  const unitForHandle = (handle, currency) => {
    const row = priceGuide[handle];
    if (!row) return null;
    const value = row[currency];
    return typeof value === "number" ? value : null;
  };

  const linePrice = (handle, qty, currency) => {
    const unit = unitForHandle(handle, currency);
    if (unit == null) return "";
    return formatMoney(unit * (qty || 1), currency);
  };

  const syncSelects = (currency) => {
    document.querySelectorAll("[data-uniko-currency-select]").forEach((select) => {
      if (select.value !== currency) select.value = currency;
    });
  };

  const updatePriceNodes = (currency) => {
    document.querySelectorAll("[data-uniko-price-handle]").forEach((node) => {
      const handle = node.getAttribute("data-uniko-price-handle");
      const qty = parseInt(node.getAttribute("data-qty") || "1", 10) || 1;
      const text = linePrice(handle, qty, currency);
      if (text) node.textContent = text;
    });
    document.querySelectorAll("[data-uniko-line-price]").forEach((node) => {
      const handle = node.getAttribute("data-handle");
      const qty = parseInt(node.getAttribute("data-qty") || "1", 10) || 1;
      const text = linePrice(handle, qty, currency);
      if (text) node.textContent = text;
    });
  };

  const syncCartAttribute = (currency) =>
    fetch("/cart/update.js", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        attributes: { payment_currency: currency },
      }),
    }).catch(() => {});

  const set = (currency, options = {}) => {
    const next = ALLOWED.has(currency) ? currency : "USD";
    localStorage.setItem(STORAGE_KEY, next);
    syncSelects(next);
    updatePriceNodes(next);
    if (!options.silentCart) syncCartAttribute(next);
    document.dispatchEvent(new CustomEvent("uniko-currency-change", { detail: { currency: next } }));
  };

  const init = () => {
    const currency = get();
    syncSelects(currency);
    updatePriceNodes(currency);
    document.querySelectorAll("[data-uniko-currency-select]").forEach((select) => {
      select.addEventListener("change", () => set(select.value));
    });
  };

  window.UnikoCurrency = { get, set, linePrice, formatMoney, unitForHandle };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();