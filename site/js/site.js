
(function () {
  const KEY = "uniko-cart";
  const root = document.body.getAttribute("data-root") || "";

  const readCart = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  };
  const writeCart = (items) => {
    localStorage.setItem(KEY, JSON.stringify(items));
    paintCount();
  };
  const paintCount = () => {
    const n = readCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(n);
      el.hidden = n === 0;
      const link = el.closest("a");
      if (link) link.setAttribute("aria-label", "Cart, " + n + " items");
    });
  };

  const siteTop = document.getElementById("site-top");
  const syncTopOffset = () => {
    if (siteTop) document.documentElement.style.setProperty("--site-top", siteTop.offsetHeight + "px");
  };
  syncTopOffset();
  window.addEventListener("resize", syncTopOffset);

  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-nav");
  const overlay = document.getElementById("mobile-overlay");
  const menuClose = document.getElementById("mobile-menu-close");
  const setMobileMenuOpen = (open) => {
    if (!header || !drawer || !toggle) return;
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  toggle?.addEventListener("click", () => setMobileMenuOpen(!document.body.classList.contains("menu-open")));
  overlay?.addEventListener("click", () => setMobileMenuOpen(false));
  menuClose?.addEventListener("click", () => setMobileMenuOpen(false));
  drawer?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMobileMenuOpen(false)));

  document.querySelectorAll("[data-uniko-open-search]").forEach((btn) => {
    btn.addEventListener("click", () => { window.location.href = root + "search.html"; });
  });

  document.querySelectorAll("[data-category-carousel], [data-review-carousel], [data-pdp-review-carousel], [data-pdp-ing-carousel]").forEach((wrap) => {
    const track = wrap.querySelector(".category-track, .review-cards-track, .uniko-pdp-keys-track");
    const prev = wrap.querySelector("[data-category-prev], [data-carousel-prev], [data-pdp-ing-prev]");
    const next = wrap.querySelector("[data-category-next], [data-carousel-next], [data-pdp-ing-next]");
    const step = () => {
      const card = track?.querySelector(".category-product-item, .review-card, .uniko-pdp-key-card");
      if (!card || !track) return 280;
      const gap = parseFloat(getComputedStyle(track).gap) || 18;
      return card.getBoundingClientRect().width + gap;
    };
    prev?.addEventListener("click", () => track?.scrollBy({ left: -step(), behavior: "smooth" }));
    next?.addEventListener("click", () => track?.scrollBy({ left: step(), behavior: "smooth" }));
  });

  const impactSection = document.getElementById("durabilite");
  const impactZoom = document.querySelector("[data-impact-zoom]");
  const updateImpactZoom = () => {
    if (!impactSection || !impactZoom) return;
    const rect = impactSection.getBoundingClientRect();
    const view = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (view - rect.top) / (view + rect.height)));
    impactZoom.style.setProperty("--impact-scale", (1.06 + progress * 0.16).toFixed(3));
  };
  window.addEventListener("scroll", updateImpactZoom, { passive: true });
  updateImpactZoom();

  document.querySelectorAll("[data-qty-minus], [data-qty-plus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      const next = Math.max(1, Number(input.value || 1) + (btn.hasAttribute("data-qty-plus") ? 1 : -1));
      input.value = String(next);
    });
  });

  const CURRENCY_KEY = "uniko_payment_currency";
  const ALLOWED = ["USD", "XOF", "EUR", "MAD"];
  const getCurrency = () => {
    const saved = localStorage.getItem(CURRENCY_KEY);
    return ALLOWED.indexOf(saved) >= 0 ? saved : "USD";
  };
  const formatMoney = (amount, currency) => {
    const n = Number(amount);
    if (currency === "XOF") return Math.round(n).toLocaleString("fr-FR") + " Fcfa";
    if (currency === "EUR") return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "€";
    if (currency === "MAD") return Math.round(n) + " Dh";
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  const unitOf = (item, currency) => {
    const map = { USD: item.usd, XOF: item.xof, EUR: item.eur, MAD: item.mad };
    return Number(map[currency] || 0);
  };
  const priceGuide = (() => {
    const el = document.getElementById("uniko-price-guide");
    if (!el) return {};
    try { return JSON.parse(el.textContent); } catch (e) { return {}; }
  })();
  const updatePriceNodes = () => {
    const currency = getCurrency();
    document.querySelectorAll("[data-uniko-price-handle]").forEach((node) => {
      const row = priceGuide[node.getAttribute("data-uniko-price-handle")];
      const qty = parseInt(node.getAttribute("data-qty") || "1", 10) || 1;
      if (row && typeof row[currency] === "number") node.textContent = formatMoney(row[currency] * qty, currency);
    });
    document.querySelectorAll("[data-uniko-currency-select]").forEach((select) => {
      if (select.value !== currency) select.value = currency;
    });
  };
  const subtotalOf = (items) => items.reduce((sum, item) => sum + unitOf(item, getCurrency()) * item.qty, 0);

  const changeQty = (handle, delta) => {
    const next = readCart().flatMap((item) => {
      if (item.handle !== handle) return [item];
      if (delta === null) return [];
      item.qty += delta;
      return item.qty > 0 ? [item] : [];
    });
    writeCart(next);
    renderDrawer();
    renderCart();
    renderCheckout();
  };

  const renderDrawer = () => {
    const wrap = document.querySelector("[data-cart-items]");
    const foot = document.querySelector("[data-cart-foot]");
    const subtotal = document.querySelector("[data-cart-subtotal]");
    if (!wrap) return;
    const items = readCart();
    const currency = getCurrency();
    if (!items.length) {
      wrap.innerHTML = '<p class="uniko-cart-empty">Your cart is empty.</p>';
      if (foot) foot.hidden = true;
      return;
    }
    if (foot) foot.hidden = false;
    if (subtotal) subtotal.textContent = formatMoney(subtotalOf(items), currency);
    wrap.innerHTML = items.map((item) => `
      <article class="uniko-cart-line">
        <a class="uniko-cart-thumb" href="${root}products/${item.handle}.html"><img src="${root}${item.image}" alt=""></a>
        <div>
          <a class="uniko-cart-line-title" href="${root}products/${item.handle}.html">${item.title}</a>
          <p class="uniko-cart-line-price">${formatMoney(unitOf(item, currency) * item.qty, currency)}</p>
          <div class="uniko-cart-line-qty">
            <button type="button" data-drawer-dec="${item.handle}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-drawer-inc="${item.handle}" aria-label="Increase quantity">+</button>
            <button type="button" class="uniko-cart-remove" data-drawer-remove="${item.handle}">Remove</button>
          </div>
        </div>
      </article>`).join("");
    wrap.querySelectorAll("[data-drawer-inc], [data-drawer-dec], [data-drawer-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const handle = btn.getAttribute("data-drawer-inc") || btn.getAttribute("data-drawer-dec") || btn.getAttribute("data-drawer-remove");
        changeQty(handle, btn.hasAttribute("data-drawer-remove") ? null : (btn.hasAttribute("data-drawer-inc") ? 1 : -1));
      });
    });
  };

  const cartDrawer = document.getElementById("uniko-cart-drawer");
  const openCart = () => {
    renderDrawer();
    if (!cartDrawer) return;
    cartDrawer.hidden = false;
    document.body.classList.add("uniko-cart-open");
  };
  const closeCart = () => {
    if (!cartDrawer) return;
    cartDrawer.hidden = true;
    document.body.classList.remove("uniko-cart-open");
  };
  document.querySelectorAll("[data-uniko-close-cart]").forEach((btn) => btn.addEventListener("click", closeCart));
  document.querySelectorAll("[data-uniko-open-cart]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });

  document.querySelectorAll("[data-add-to-cart]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const qty = Math.max(1, Number(form.querySelector("input")?.value || 1));
      const items = readCart();
      const handle = form.getAttribute("data-handle");
      const found = items.find((item) => item.handle === handle);
      if (found) found.qty += qty;
      else items.push({
        handle,
        title: form.getAttribute("data-title"),
        usd: Number(form.getAttribute("data-usd")),
        xof: Number(form.getAttribute("data-xof")),
        eur: Number(form.getAttribute("data-eur")),
        mad: Number(form.getAttribute("data-mad")),
        label: form.getAttribute("data-label"),
        image: form.getAttribute("data-image"),
        qty
      });
      writeCart(items);
      openCart();
    });
  });

  const renderCart = () => {
    const box = document.getElementById("cart-lines");
    if (!box) return;
    const items = readCart();
    const currency = getCurrency();
    if (!items.length) {
      box.innerHTML = '<p>Your cart is empty.</p>';
      document.getElementById("cart-total").textContent = "";
      return;
    }
    box.innerHTML = items.map((item) => `
      <article class="cart-line">
        <img src="${root}${item.image}" alt="">
        <div>
          <h2>${item.title}</h2>
          <p class="shop-price">${formatMoney(unitOf(item, currency), currency)} each</p>
          <div class="cart-qty">
            <button type="button" data-cart-dec="${item.handle}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${item.handle}">+</button>
            <button type="button" class="cart-remove" data-cart-remove="${item.handle}">Remove</button>
          </div>
        </div>
        <strong>${formatMoney(unitOf(item, currency) * item.qty, currency)}</strong>
      </article>`).join("");
    document.getElementById("cart-total").textContent = "Subtotal: " + formatMoney(subtotalOf(items), currency);
    box.querySelectorAll("[data-cart-inc], [data-cart-dec], [data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const handle = btn.getAttribute("data-cart-inc") || btn.getAttribute("data-cart-dec") || btn.getAttribute("data-cart-remove");
        changeQty(handle, btn.hasAttribute("data-cart-remove") ? null : (btn.hasAttribute("data-cart-inc") ? 1 : -1));
      });
    });
  };

  const summaryOf = (items) => {
    const currency = getCurrency();
    const lines = items.map((item) =>
      item.title + " x " + item.qty + "\n  " + formatMoney(unitOf(item, currency) * item.qty, currency) + "\n  Guide: " + item.label
    );
    return lines.join("\n\n") + "\n\nPay in: " + currency + "\nSubtotal: " + formatMoney(subtotalOf(items), currency);
  };

  const renderCheckout = () => {
    const box = document.getElementById("checkout-summary");
    if (!box) return;
    const items = readCart();
    if (!items.length) {
      box.innerHTML = '<p>Your cart is empty. <a href="' + root + 'shop.html">Shop products</a></p>';
      return;
    }
    box.innerHTML = "<pre>" + summaryOf(items) + "\nDelivery: confirmed by email after the order.</pre>";
  };

  const setCurrency = (currency) => {
    const next = ALLOWED.indexOf(currency) >= 0 ? currency : "USD";
    localStorage.setItem(CURRENCY_KEY, next);
    updatePriceNodes();
    renderDrawer();
    renderCart();
    renderCheckout();
  };
  document.querySelectorAll("[data-uniko-currency-select]").forEach((select) => {
    select.addEventListener("change", () => setCurrency(select.value));
  });

  async function sendMail(payload) {
    const endpoint = root + "send-order.php";
    try {
      const phpRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: payload.type,
          orderNo: payload.orderNo,
          subject: payload.subject,
          email: payload.email,
          fields: payload.fields
        })
      });
      const phpData = await phpRes.json().catch(() => null);
      if (phpRes.ok && phpData && phpData.ok && !payload.file) return phpData;
    } catch (error) {}

    const body = new FormData();
    body.append("_subject", payload.subject);
    body.append("_captcha", "false");
    body.append("_template", "table");
    body.append("_replyto", payload.email || "unikobeauties@gmail.com");
    Object.keys(payload.fields).forEach((key) => body.append(key, payload.fields[key] == null ? "" : String(payload.fields[key])));
    if (payload.file) body.append("attachment", payload.file, payload.file.name);
    let res;
    try {
      res = await fetch("https://formsubmit.co/ajax/unikobeauties@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body
      });
    } catch (error) {
      const err = new Error("Email service is not reachable.");
      err.offline = true;
      throw err;
    }
    const raw = await res.text();
    let data = {};
    try { data = JSON.parse(raw); } catch (error) {}
    const message = String(data.message || "");
    if (!res.ok || data.success === false || data.success === "false" || /error code/i.test(raw)) {
      const err = new Error(message || "Email service did not accept the order.");
      if (/activat/i.test(message)) err.activation = true;
      if (res.status >= 500 || /52[0-9]/.test(raw)) err.offline = true;
      throw err;
    }
    return { ok: true, order: payload.orderNo, via: "formsubmit" };
  }

  const mailError = (error) => {
    if (error && error.activation) {
      return "The store inbox still needs one confirmation. Open unikobeauties@gmail.com, click Activate Form, then send this again.";
    }
    if (error && error.offline) {
      return "The email service is busy right now. Wait a minute and press the button again.";
    }
    return "We could not send the email automatically. Please email unikobeauties@gmail.com.";
  };

  const checkout = document.getElementById("checkout-form");
  checkout?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("checkout-status");
    const items = readCart();
    if (!items.length) {
      status.hidden = false;
      status.textContent = "Add a product before placing an order.";
      status.className = "form-status is-error";
      return;
    }
    const formData = new FormData(checkout);
    const data = Object.fromEntries(formData.entries());
    const slip = formData.get("slip");
    const file = slip && slip.size ? slip : null;
    if (file && file.size > 8 * 1024 * 1024) {
      status.hidden = false;
      status.textContent = "The payment slip is too large. Use a photo or PDF under 8 MB.";
      status.className = "form-status is-error";
      return;
    }
    const orderNo = "UB" + Date.now().toString().slice(-10);
    const text = summaryOf(items) + "\nDelivery: confirmed by email after the order.";
    status.hidden = false;
    status.textContent = "Sending your order…";
    status.className = "form-status";
    try {
      const result = await sendMail({
        type: "order",
        orderNo,
        subject: "Uniko Beauties order " + orderNo,
        email: data.email,
        file,
        fields: {
          order_number: orderNo,
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          country: data.country,
          payment: data.payment,
          notes: data.notes || "",
          payment_slip: file ? file.name : "Not attached yet",
          order_details: text
        }
      });
      sessionStorage.setItem("uniko-last-order", JSON.stringify({ orderNo: result.order || orderNo, text, name: data.name, email: data.email }));
      writeCart([]);
      window.location.href = root + "thank-you.html";
    } catch (error) {
      status.hidden = false;
      status.textContent = mailError(error);
      status.className = "form-status is-error";
    }
  });

  const contact = document.getElementById("contact-form");
  contact?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("contact-status");
    const data = Object.fromEntries(new FormData(contact).entries());
    status.hidden = false;
    status.textContent = "Sending…";
    status.className = "form-status";
    try {
      await sendMail({
        type: "contact",
        orderNo: "MSG" + Date.now().toString().slice(-8),
        subject: "Uniko Beauties message from " + data.name,
        email: data.email,
        fields: data
      });
      contact.reset();
      status.textContent = "Thank you. Your message has been sent.";
      status.className = "form-status";
    } catch (error) {
      status.hidden = false;
      status.textContent = mailError(error);
      status.className = "form-status is-error";
    }
  });

  const slipForm = document.getElementById("slip-form");
  slipForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("slip-status");
    const formData = new FormData(slipForm);
    const data = Object.fromEntries(formData.entries());
    const file = formData.get("slip");
    if (!file || !file.size) {
      status.hidden = false;
      status.textContent = "Choose the payment slip photo or PDF first.";
      status.className = "form-status is-error";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      status.hidden = false;
      status.textContent = "The payment slip is too large. Use a photo or PDF under 8 MB.";
      status.className = "form-status is-error";
      return;
    }
    status.hidden = false;
    status.textContent = "Sending your payment slip…";
    status.className = "form-status";
    try {
      await sendMail({
        type: "slip",
        orderNo: data.order_number,
        subject: "Uniko Beauties payment slip " + data.order_number,
        email: data.email,
        file,
        fields: {
          order_number: data.order_number,
          email: data.email,
          payment_slip: file.name,
          message: "Customer says this order is paid. The receipt is attached."
        }
      });
      slipForm.reset();
      if (data.order_number) document.getElementById("slip-order").value = data.order_number;
      status.textContent = "Payment slip sent. We will confirm the payment by email.";
      status.className = "form-status";
    } catch (error) {
      status.hidden = false;
      status.textContent = mailError(error);
      status.className = "form-status is-error";
    }
  });

  const search = document.getElementById("site-search");
  search?.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll("[data-search]").forEach((card) => {
      card.hidden = q && card.getAttribute("data-search").indexOf(q) === -1;
    });
  });

  const thanks = document.getElementById("thank-you-copy");
  if (thanks) {
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem("uniko-last-order") || "null"); } catch (e) {}
    if (saved) {
      thanks.innerHTML = "<p>Order <strong>" + saved.orderNo + "</strong> for " + saved.name + ".</p><p>A copy was sent to unikobeauties@gmail.com. We will reply with delivery charges and payment steps (PayPal, Orange Money, or another method we confirm).</p><p>After you pay, send the receipt with the button below.</p>";
      const slipOrder = document.getElementById("slip-order");
      const slipEmail = document.getElementById("slip-email");
      if (slipOrder) slipOrder.value = saved.orderNo || "";
      if (slipEmail && saved.email) slipEmail.value = saved.email;
    }
  }

  paintCount();
  updatePriceNodes();
  renderDrawer();
  renderCart();
  renderCheckout();
})();
