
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
      window.location.href = root + "cart.html";
    });
  });

  const money = (n) => "$" + n.toFixed(2);

  const renderCart = () => {
    const box = document.getElementById("cart-lines");
    if (!box) return;
    const items = readCart();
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
          <p class="shop-price">${item.label}</p>
          <div class="cart-qty">
            <button type="button" data-cart-dec="${item.handle}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${item.handle}">+</button>
            <button type="button" class="cart-remove" data-cart-remove="${item.handle}">Remove</button>
          </div>
        </div>
        <strong>${money(item.usd * item.qty)}</strong>
      </article>`).join("");
    const usd = items.reduce((s, i) => s + i.usd * i.qty, 0);
    const xof = items.reduce((s, i) => s + i.xof * i.qty, 0);
    const eur = items.reduce((s, i) => s + i.eur * i.qty, 0);
    const mad = items.reduce((s, i) => s + i.mad * i.qty, 0);
    document.getElementById("cart-total").textContent =
      "Subtotal: " + money(usd) + " / " + xof.toLocaleString() + " Fcfa / " + eur.toFixed(2) + "€ / " + mad.toLocaleString() + " Dh";
    box.querySelectorAll("[data-cart-inc], [data-cart-dec], [data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const handle = btn.getAttribute("data-cart-inc") || btn.getAttribute("data-cart-dec") || btn.getAttribute("data-cart-remove");
        const next = readCart().flatMap((item) => {
          if (item.handle !== handle) return [item];
          if (btn.hasAttribute("data-cart-remove")) return [];
          item.qty += btn.hasAttribute("data-cart-inc") ? 1 : -1;
          return item.qty > 0 ? [item] : [];
        });
        writeCart(next);
        renderCart();
      });
    });
  };

  const summaryOf = (items) => items.map((item) =>
    item.title + " x " + item.qty + "\n  " + item.label + "\n  Line: $" + (item.usd * item.qty).toFixed(2)
    + " / " + (item.xof * item.qty) + " Fcfa / " + (item.eur * item.qty).toFixed(2) + "€ / " + (item.mad * item.qty) + " Dh"
  ).join("\n\n");

  const renderCheckout = () => {
    const box = document.getElementById("checkout-summary");
    if (!box) return;
    const items = readCart();
    if (!items.length) {
      box.innerHTML = '<p>Your cart is empty. <a href="' + root + 'shop.html">Shop products</a></p>';
      return;
    }
    const usd = items.reduce((s, i) => s + i.usd * i.qty, 0);
    box.innerHTML = "<pre>" + summaryOf(items) + "\n\nUSD subtotal: $" + usd.toFixed(2) + "</pre>";
  };

  async function sendMail(payload) {
    const endpoint = root + "send-order.php";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) return await res.json();
      if (res.status !== 404) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not send the order email.");
      }
    } catch (error) {
      if (error.message && error.message.indexOf("Could not") === 0) throw error;
    }
    const body = new FormData();
    body.append("_subject", payload.subject);
    body.append("_captcha", "false");
    body.append("_template", "table");
    body.append("_replyto", payload.email);
    Object.keys(payload.fields).forEach((key) => body.append(key, payload.fields[key]));
    const res = await fetch("https://formsubmit.co/ajax/unikobeauties@gmail.com", {
      method: "POST",
      headers: { Accept: "application/json" },
      body
    });
    if (!res.ok) throw new Error("Email service did not accept the order.");
    return { ok: true, order: payload.orderNo, via: "formsubmit" };
  }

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
    const data = Object.fromEntries(new FormData(checkout).entries());
    const orderNo = "UB" + Date.now().toString().slice(-10);
    const usd = items.reduce((s, i) => s + i.usd * i.qty, 0);
    const text = summaryOf(items) + "\n\nUSD subtotal: $" + usd.toFixed(2) + "\nDelivery: confirmed by email after the order.";
    status.hidden = false;
    status.textContent = "Sending your order…";
    status.className = "form-status";
    try {
      const result = await sendMail({
        type: "order",
        orderNo,
        subject: "Uniko Beauties order " + orderNo,
        email: data.email,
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
          order_details: text
        }
      });
      sessionStorage.setItem("uniko-last-order", JSON.stringify({ orderNo: result.order || orderNo, text, name: data.name }));
      writeCart([]);
      window.location.href = root + "thank-you.html";
    } catch (error) {
      status.hidden = false;
      status.innerHTML = "We could not send the email automatically. Please email <a href=\"mailto:unikobeauties@gmail.com\">unikobeauties@gmail.com</a> with this order:<br><pre>" + text.replace(/</g, "") + "</pre>";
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
      status.textContent = "Message was not sent. Email unikobeauties@gmail.com directly.";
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
      thanks.innerHTML = "<p>Order <strong>" + saved.orderNo + "</strong> for " + saved.name + ".</p><p>A copy was sent to unikobeauties@gmail.com. We will reply with delivery charges and payment steps (PayPal, Orange Money, or another method we confirm).</p>";
    }
  }

  paintCount();
  renderCart();
  renderCheckout();
})();
