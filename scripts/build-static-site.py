# -*- coding: utf-8 -*-
"""Build the Shopify-free static site into site/ (one HTML file per page, inline CSS)."""
from pathlib import Path
import json
import re
import shutil
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")
PRODUCT_LIQUID = (ROOT / "sections" / "uniko-product.liquid").read_text(encoding="utf-8")

PRODUCTS = [
    {
        "handle": "aloe-vera-shampoo",
        "title": "Aloe vera shampoo",
        "eyebrow": "Uniko Beauties",
        "who": "For who: Men, Women, Kids — the whole family",
        "intro": "Shampoo for natural hair and locks",
        "size": "Size: 500 ml",
        "usd": 10.85, "xof": 5000, "eur": 8.90, "mad": 75,
        "label": "10.85$ (USD) / 5000 Fcfa / 8,90€ / 75 Dh (Moroccan)",
        "image": "images/catalog/aloe-vera-shampoo.png",
        "copy_from": "product images/AloeVeraShampoo.png",
        "desc_en": "A gentle aloe vera shampoo for body and hair (500 ml). Cleanses while helping maintain moisture and comfort for all skin and hair types. Free from sulfates, silicones and parabens.",
        "desc_fr": "Shampoing doux à l'aloe vera pour le corps et les cheveux (500 ml). Nettoie tout en préservant l'hydratation — pour tous types de peau et de cheveux. Sans sulfates, silicones ni parabènes.",
        "how_en": "Shake well and apply the shampoo 1 to 2 times on the entire hair, from the scalp to the tips, then rinse. Repeat if necessary.",
        "how_fr": "Secouer et appliquez 1 à 2 fois le shampoing sur l'ensemble des cheveux en partant du cuir chevelu aux pointes puis rincer. Renouveler le procédé si nécessaire.",
        "ing_en": "Aloe vera, basil, vegetable oils, natural scented water, sodium hydroxide, water.",
        "ing_fr": "Aloe vera, basilique, huiles végétales, eau de senteur naturel, hydroxyde de sodium, eau.",
        "keys": ("pdp_desc_en", "pdp_desc_fr", "pdp_how_en", "pdp_how_fr", "pdp_ing_en", "pdp_ing_fr"),
        "variants": (
            {"id": "lock", "key": "var_lock", "en": "Shampo For Lock"},
            {"id": "natural", "key": "var_natural", "en": "Shampo For Natural"},
        ),
        "section": None,
    },
    {
        "handle": "xtremely-pretty-spray",
        "title": "Xtremely Pretty Spray",
        "eyebrow": "UniKo Beauties | Hair Care Range",
        "who": "For who: Women, Girls",
        "size": "",
        "usd": 9.99, "xof": 4000, "eur": 9.50, "mad": 90,
        "label": "9.99$ (USD) / 4000 Fcfa / 9,50€ / 90 Dh (Moroccan)",
        "image": "images/catalog/xtremely-pretty-spray.png",
        "desc_en": "An overnight scalp spray with water, cinnamon and clove. Before bed, apply to clean hair focusing on the scalp — do not rinse.",
        "desc_fr": "Spray de nuit pour le cuir chevelu à base d'eau, cannelle et clou de girofle. Avant le coucher, appliquez sur cheveux propres en ciblant le cuir chevelu — ne pas rincer.",
        "how_en": "Before going to bed, apply the spray to clean hair, focusing on the scalp. Do not rinse.",
        "how_fr": "Avant le coucher, vaporisez sur cheveux propres en insistant sur le cuir chevelu. Ne pas rincer.",
        "ing_en": "Water, cinnamon, clove.",
        "ing_fr": "Eau, cannelle, clou de girofle.",
        "keys": ("pdp_spray_desc_en", "pdp_spray_desc_fr", "pdp_spray_how_en", "pdp_spray_how_fr", "pdp_spray_ing_en", "pdp_spray_ing_fr"),
        "section": "snippets/uniko-pdp-spray-sections.liquid",
        "copy_from": "product images/xtremelypreetyspray.png",
    },
    {
        "handle": "hair-milk",
        "title": "Hair Milk Goldy Treasure",
        "eyebrow": "UniKo Beauties | Hair Care Range",
        "who": "For who: Men, Women, Kids — the whole family",
        "size": "",
        "usd": 13.49, "xof": 6500, "eur": 13, "mad": 130,
        "label": "13.49$ (USD) / 6500 Fcfa / 13€ / 130 Dh (Moroccan)",
        "image": "images/catalog/hair-milk.png",
        "desc_en": "This 3-in-1 hair milk with a creamy texture helps hydrate and nourish your hair daily while supporting a beautiful look. Rich in fiber-loving care for naturally defined curls, in shaa Allah.",
        "desc_fr": "Ce lait capillaire 3-en-1 à texture crémeuse hydrate et nourrit au quotidien tout en préservant une belle tenue. Soin riche pour des boucles naturellement définies, in shaa Allah.",
        "how_en": "Apply every morning. Also use as a mask, a leave-in, or a detangler.",
        "how_fr": "Appliquer chaque matin. Utilisable aussi en masque, sans rinçage ou démêlant.",
        "ing_en": "Aloe vera, vitamin E, natural exotic scent, pure sesame butter or shea butter, basil.",
        "ing_fr": "Aloe vera, vitamine E, senteur exotique naturelle, beurre de sésame pur ou beurre de karité, basilique.",
        "keys": ("pdp_milk_desc_en", "pdp_milk_desc_fr", "pdp_milk_how_en", "pdp_milk_how_fr", "pdp_milk_ing_en", "pdp_milk_ing_fr"),
        "section": "snippets/uniko-pdp-hair-milk-sections.liquid",
        "copy_from": "product images/hairmalik.png",
    },
    {
        "handle": "mask-pouss-2-in-1",
        "title": "Mask Pouss+ 2 in 1",
        "eyebrow": "UniKo Beauties | Hair Care Range",
        "who": "For who: Women, Girls",
        "size": "",
        "usd": 13.49, "xof": 6000, "eur": 12, "mad": 130,
        "label": "13.49$ (USD) / 6000 Fcfa / 12€ / 130 Dh (Moroccan)",
        "image": "images/catalog/mask-pouss-2-in-1.png",
        "desc_en": "A nourishing 2-in-1 hair mask to support growth and strength. Apply as a treatment or leave-in for softer, cared-for hair with regular use.",
        "desc_fr": "Masque capillaire 2-en-1 nourrissant pour la pousse et la force des cheveux. S'utilise en soin ou sans rinçage pour des cheveux plus doux au quotidien.",
        "how_en": "Apply the treatment and leave it on for at least 1 hour, or even overnight, before rinsing. Then wash your hair with shampoo, or you can use it as a leave-in.",
        "how_fr": "Appliquez le soin et laissez poser au moins 1 heure, ou toute la nuit, avant de rincer. Lavez ensuite au shampoing, ou utilisez-le en leave-in.",
        "ing_en": "Aloe vera, pure shea butter, hibiscus, vitamin E, basil, peppermint essential oil.",
        "ing_fr": "Aloe vera, beurre de karité pur, hibiscus, vitamine E, basilique, huile essentielle de menthe poivrée.",
        "keys": ("pdp_mask_desc_en", "pdp_mask_desc_fr", "pdp_mask_how_en", "pdp_mask_how_fr", "pdp_mask_ing_en", "pdp_mask_ing_fr"),
        "section": "snippets/uniko-pdp-mask-pouss-sections.liquid",
        "copy_from": "product images/maskpause.png",
    },
    {
        "handle": "detangling-cream",
        "title": "Detangling cream",
        "eyebrow": "UniKo Beauties | Hair Care Range",
        "who": "For who: Men, Women, Kids — the whole family",
        "size": "",
        "usd": 12.60, "xof": 5500, "eur": 9.99, "mad": 110,
        "label": "12.60$ (USD) / 5500 Fcfa / 9,99€ / 110 Dh (Moroccan)",
        "image": "images/catalog/detangling-cream.jpg",
        "copy_from": "product images/detanglingcream.jpg",
        "desc_en": "A family detangling cream that helps slip through knots while nourishing the scalp. Apply a small amount through sectioned hair for softer, easier styling.",
        "desc_fr": "Crème démêlante pour toute la famille : elle facilite le démêlage tout en nourrissant le cuir chevelu. Appliquez une petite quantité sur cheveux sectionnés pour un coiffage plus doux.",
        "how_en": "Section your hair and apply a small amount throughout, focusing on the scalp.",
        "how_fr": "Séparez vos cheveux en sections et appliquez une petite quantité sur l'ensemble, en insistant sur le cuir chevelu.",
        "ing_en": "Aloe vera, vitamin E, pure shea butter, basil, peppermint essential oil.",
        "ing_fr": "Aloe vera, vitamine E, beurre de karité pur, basilique, huile essentielle de menthe poivrée.",
        "keys": ("pdp_det_desc_en", "pdp_det_desc_fr", "pdp_det_how_en", "pdp_det_how_fr", "pdp_det_ing_en", "pdp_det_ing_fr"),
        "section": "snippets/uniko-pdp-detangling-sections.liquid",
    },
    {
        "handle": "queeny-lotion",
        "title": "Queeny Lotion",
        "eyebrow": "UniKo Beauties | Hair Care Range",
        "who": "For who: Women (not for pregnant women)",
        "size": "",
        "usd": 9.99, "xof": 4500, "eur": 9.50, "mad": 90,
        "label": "9.99$ (USD) / 4500 Fcfa / 9,50€ / 90 Dh (Moroccan)",
        "image": "images/catalog/queeny-lotion.png",
        "desc_en": "An overnight hair lotion from roots to ends. Queeny lotion also helps exfoliate the scalp and fight dandruff with regular evening use.",
        "desc_fr": "Lotion capillaire de nuit, des racines aux pointes. Queeny lotion aide aussi à exfolier le cuir chevelu et à lutter contre les pellicules lors d'une utilisation du soir régulière.",
        "how_en": "Before going to bed, apply the Queeny lotion from the roots to the ends. The lotion also exfoliates the scalp and fights dandruff.",
        "how_fr": "Avant de vous coucher, appliquez la Queeny lotion des racines aux pointes. La lotion exfolie aussi le cuir chevelu et aide à lutter contre les pellicules.",
        "ing_en": "Aloe vera, vitamin E, tea tree / peppermint essential oil.",
        "ing_fr": "Aloe vera, vitamine E, huile essentielle de tea tree / menthe poivrée.",
        "keys": ("pdp_queeny_desc_en", "pdp_queeny_desc_fr", "pdp_queeny_how_en", "pdp_queeny_how_fr", "pdp_queeny_ing_en", "pdp_queeny_ing_fr"),
        "section": "snippets/uniko-pdp-queeny-sections.liquid",
        "copy_from": "product images/quennylotion.png",
    },
    {
        "handle": "yiri-soap",
        "title": "YIRI Soap",
        "eyebrow": "UniKo Beauties | Face Care Range",
        "who": "For who: Men, Women, Kids — the whole family",
        "size": "",
        "usd": 6.50, "xof": 2500, "eur": 5.90, "mad": 50,
        "label": "6.50$ (USD) / 2500 Fcfa / 5,90€ / 50 Dh (Moroccan)",
        "image": "images/catalog/yiri-soap.jpg",
        "copy_from": "product images/yirisoap.jpg",
        "desc_en": "A botanical face soap with aloe vera, basil and vegetable oils. Apply to the face, leave on for a few minutes, then rinse — and reapply at night before sleeping for best results.",
        "desc_fr": "Savon botanique pour le visage à l'aloe vera, au basilic et aux huiles végétales. Appliquez sur le visage, laissez poser quelques minutes, puis rincez — et réappliquez le soir avant de dormir pour de meilleurs résultats.",
        "how_en": "Apply the soap to the face and leave it on for a few minutes before rinsing. (Reapply at night before sleeping for best results.)",
        "how_fr": "Appliquez le savon sur le visage et laissez poser quelques minutes avant de rincer. (Réappliquez le soir avant de dormir pour de meilleurs résultats.)",
        "ing_en": "Aloe vera, basil, vegetable oils, sodium hydroxide, water.",
        "ing_fr": "Aloe vera, basilique, huiles végétales, hydroxyde de sodium, eau.",
        "keys": ("pdp_yiri_desc_en", "pdp_yiri_desc_fr", "pdp_yiri_how_en", "pdp_yiri_how_fr", "pdp_yiri_ing_en", "pdp_yiri_ing_fr"),
        "section": "snippets/uniko-pdp-yiri-sections.liquid",
    },
    {
        "handle": "facial-spray",
        "title": "Facial Spray",
        "eyebrow": "UniKo Beauties | Face Care Range",
        "who": "For who: Women, Girls",
        "size": "",
        "usd": 9.10, "xof": 4000, "eur": 7.50, "mad": 70,
        "label": "9.10$ (USD) / 4000 Fcfa / 7,50€ / 70 Dh (Moroccan)",
        "image": "images/catalog/facial-spray.jpg",
        "copy_from": "product images/facialspray.jpg",
        "desc_en": "A face spray with aloe vera and vitamin E. Shake well and apply after cleansing with YIRI soap, morning and evening, without adding any other products.",
        "desc_fr": "Brume visage à l'aloe vera et à la vitamine E. Bien agiter et appliquer après le nettoyage au savon YIRI, matin et soir, sans ajouter d'autres produits.",
        "how_en": "Shake well and gently apply the spray after thoroughly cleansing your face with the Yiri soap. It is recommended to use it in the morning and evening without adding any other products.",
        "how_fr": "Bien agiter et appliquer délicatement le spray après avoir soigneusement nettoyé le visage avec le savon Yiri. Il est recommandé de l'utiliser le matin et le soir, sans ajouter d'autres produits.",
        "ing_en": "Aloe vera, vitamin E.",
        "ing_fr": "Aloe vera, vitamine E.",
        "keys": ("pdp_facial_desc_en", "pdp_facial_desc_fr", "pdp_facial_how_en", "pdp_facial_how_fr", "pdp_facial_ing_en", "pdp_facial_ing_fr"),
        "section": "snippets/uniko-pdp-facial-spray-sections.liquid",
    },
    {
        "handle": "rajel-beard-spray",
        "title": "Rajel Beard Spray",
        "eyebrow": "UniKo Beauties | Beard Care Range",
        "who": "For who: Men, Boys",
        "size": "",
        "usd": 9.99, "xof": 4000, "eur": 9.50, "mad": 90,
        "label": "9.99$ (USD) / 4000 Fcfa / 9,50€ / 90 Dh (Moroccan)",
        "image": "images/catalog/rajel-beard-spray.png",
        "copy_from": "product images/rajel beared spray.png",
        "desc_en": "A beard spray with aloe vera, peppermint essential oil and vitamin E. Shake well and apply delicately all over the beard — especially in the morning.",
        "desc_fr": "Spray barbe à l'aloe vera, à l'huile essentielle de menthe poivrée et à la vitamine E. Bien agiter et appliquer délicatement sur toute la barbe — surtout le matin.",
        "how_en": "Shake well and delicately apply all over your beard. It is recommended to use it especially in the morning.",
        "how_fr": "Bien agiter et appliquer délicatement sur toute la barbe. Il est recommandé de l'utiliser surtout le matin.",
        "ing_en": "Aloe vera, peppermint essential oil, vitamin E.",
        "ing_fr": "Aloe vera, huile essentielle de menthe poivrée, vitamine E.",
        "keys": ("pdp_rajel_desc_en", "pdp_rajel_desc_fr", "pdp_rajel_how_en", "pdp_rajel_how_fr", "pdp_rajel_ing_en", "pdp_rajel_ing_fr"),
        "section": "snippets/uniko-pdp-rajel-sections.liquid",
        "price_note": "Theme had no stored Rajel price. This page uses the same band as Xtremely Pretty Spray until you confirm the real price.",
    },
    {
        "handle": "moisturizing-balm",
        "title": "Moisturizing Balm",
        "eyebrow": "UniKo Beauties | Body Care Range",
        "who": "For who: Men, Women, Kids — the whole family",
        "size": "",
        "usd": 13.45, "xof": 6000, "eur": 13, "mad": 130,
        "label": "13.45$ (USD) / 6000 Fcfa / 13€ / 130 Dh (Moroccan)",
        "image": "images/catalog/moisturizing-balm.png",
        "copy_from": "product images/moisturizingbalm.png",
        "desc_en": "A moisturizing balm with aloe vera, vitamin E and cocoa butter or sesame butter. Apply all over the body for deep hydration that enhances the skin, bi idnillah.",
        "desc_fr": "Baume hydratant à l'aloe vera, à la vitamine E et au beurre de cacao ou de sésame. Appliquez sur tout le corps pour une hydratation profonde qui sublime la peau, bi idnillah.",
        "how_en": "Apply the balm all over the body. This balm provides deep hydration and enhances the skin, bi idnillah.",
        "how_fr": "Appliquez le baume sur tout le corps. Ce baume offre une hydratation profonde et sublime la peau, bi idnillah.",
        "ing_en": "Aloe vera, vitamin E, cocoa butter or sesame butter.",
        "ing_fr": "Aloe vera, vitamine E, beurre de cacao ou beurre de sésame.",
        "keys": ("pdp_balm_desc_en", "pdp_balm_desc_fr", "pdp_balm_how_en", "pdp_balm_how_fr", "pdp_balm_ing_en", "pdp_balm_ing_fr"),
        "section": "snippets/uniko-pdp-balm-sections.liquid",
    },
]


def extract(html, start, end):
    i = html.find(start)
    if i < 0:
        raise SystemExit("missing " + start[:40])
    j = html.find(end, i)
    return html[i:j]


BASE_CSS = extract(INDEX, "<style>", "</style>").replace("<style>", "", 1)
PDP_CSS = extract(PRODUCT_LIQUID, "{% stylesheet %}", "{% endstylesheet %}")
PDP_CSS = PDP_CSS.replace("{% stylesheet %}", "", 1)

EXTRA_CSS = """
.page-wrap { max-width: 1120px; margin: 0 auto; padding: 28px 22px 88px; }
.page-title { font-family: "Cormorant Garamond", Georgia, serif; font-size: clamp(36px, 5vw, 56px); font-weight: 600; color: var(--green); margin: 0 0 12px; }
.page-lead, .policy p { font-size: 15px; line-height: 1.7; color: #2c2c2c; margin: 0 0 12px; }
.policy h2 { font-family: "Cormorant Garamond", Georgia, serif; font-size: 28px; color: var(--green); margin: 26px 0 8px; }
.policy a { color: var(--green); font-weight: 600; }
.shop-grid, .search-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 22px; }
.shop-card { display: flex; flex-direction: column; gap: 8px; }
.shop-card img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; background: #fff; border-radius: 18px; padding: 0; }
.shop-card h2 { font-family: "Cormorant Garamond", Georgia, serif; font-size: 28px; font-weight: 600; color: var(--ink); }
.shop-price { color: var(--green); font-size: 13px; font-weight: 600; line-height: 1.45; }
.uniko-currency-picker { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; font-family: Montserrat, Arial, sans-serif; font-size: 13px; color: #1f1c19; }
.uniko-currency-picker--compact { margin: 0; }
.header-tools .uniko-currency-picker--compact { margin-left: 4px; }
.uniko-currency-picker-select { font-family: Montserrat, Arial, sans-serif; font-size: 12px; padding: 4px 8px; border: 1px solid #c9c2b8; border-radius: 4px; background: #fff; color: #1f1c19; }
.uniko-cart-drawer[hidden] { display: none !important; }
body.uniko-cart-open { overflow: hidden; }
.category-card-price-now { margin-top: 6px; font-size: 13px; font-weight: 700; color: #0d3d24; }
.category-product-item { width: 280px; }
.category-product-visual .category-card-media {
  position: relative;
  aspect-ratio: 1 / 1;
  height: auto;
  padding: 0;
}
.category-product-visual .category-card-media img,
.category-product-visual .category-card-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  object-fit: contain;
  object-position: center;
  mix-blend-mode: normal;
}
.shop-card .category-card-shop-btn { align-self: flex-start; }
.form-grid, .checkout-grid { display: grid; gap: 14px; max-width: 680px; margin-top: 18px; }
.form-grid label, .checkout-grid label { display: grid; gap: 6px; font-size: 13px; font-weight: 600; color: var(--green); }
.form-grid input, .form-grid textarea, .checkout-grid input, .checkout-grid textarea, .checkout-grid select, .search-box input {
  width: 100%; border: 1px solid #d9d3cc; border-radius: 12px; padding: 12px 14px; font-family: Montserrat, Arial, sans-serif; font-size: 15px; color: #2c2c2c; background: #fff;
}
.form-grid button, .checkout-grid button, .cart-checkout {
  display: inline-block; border: 0; border-radius: 999px; padding: 12px 28px; background: var(--green); color: #fff; font-family: Montserrat, Arial, sans-serif; font-size: 14px; font-weight: 600; cursor: pointer;
}
.checkout-steps { margin: 10px 0 0; padding-left: 18px; max-width: 680px; }
.checkout-steps li { margin: 6px 0; }
.pay-accounts { border: 0; margin: 0; padding: 0; display: grid; gap: 10px; }
.pay-accounts legend { font-size: 13px; font-weight: 700; color: var(--green); padding: 0; }
.pay-account { display: grid; grid-template-columns: 22px 1fr; column-gap: 10px; row-gap: 2px; align-items: center; border: 1px solid #d9d3cc; border-radius: 14px; padding: 12px 14px; background: #fff; cursor: pointer; }
.checkout-grid .pay-account input { width: 18px; height: 18px; margin: 0; padding: 0; grid-row: 1 / span 2; }
.pay-account strong { font-size: 14px; }
.pay-account span { font-weight: 600; color: #1f1c19; }
.pay-account:has(input:checked) { border-color: #0d3d24; background: #f3f7f4; }
.checkout-totals .is-total { margin-top: 8px; font-size: 18px; font-weight: 700; color: #0d3d24; }
.cart-line { display: grid; grid-template-columns: 84px 1fr auto; gap: 14px; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--line); }
.cart-line img { width: 84px; height: 104px; object-fit: cover; border-radius: 12px; background: var(--card-bg); }
.cart-qty { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; }
.is-gift .uniko-cart-line-title, .is-gift h2 { color: var(--green); }
.gift-tag { display: inline-block; margin-bottom: 6px; padding: 3px 10px; border-radius: 999px; background: var(--green); color: #fff; font-size: 11px; font-weight: 700; }
.cart-qty button, .cart-remove { border: 1px solid var(--line); background: #fff; border-radius: 999px; min-width: 32px; height: 32px; cursor: pointer; }
.cart-total { margin: 18px 0; font-weight: 700; color: var(--green); }
.field-hint { font-weight: 500; color: #5c564e; font-size: 12px; }
.order-note, .form-status { background: #f6f3ef; border-radius: 14px; padding: 14px 16px; margin: 14px 0; font-size: 14px; line-height: 1.6; }
.form-status.is-error { background: #fdecec; color: #8a2b2b; }
.about-photos { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-top: 22px; }
.about-photos img { width: 100%; border-radius: 16px; }
.search-box { margin: 8px 0 22px; max-width: 420px; }
img:not(.logo-img):not(.mobile-drawer-brand-img), video { max-width: 100%; }
.category-product-visual .category-card-media img,
.category-product-visual .category-card-img,
.uniko-pdp-main-img,
.uniko-pdp-variant-option img { max-width: none; }
.uniko-cart-thumb img { display: block; width: 100%; height: 100%; max-width: none; object-fit: contain; background: #fff; }
.cart-line img { display: block; width: 84px; height: 104px; max-width: none; object-fit: contain; background: #fff; }
@media (max-width: 700px) {
  .page-wrap { padding: 18px 14px 64px; }
  .page-title { font-size: clamp(32px, 9vw, 44px); }
  .shop-grid, .search-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .shop-card h2 { font-size: 22px; }
  .category-product-item { width: min(78vw, 260px); }
  .cart-line { grid-template-columns: 72px minmax(0, 1fr); }
  .cart-line strong { grid-column: 2; }
  .form-grid button, .checkout-grid button, .cart-checkout { width: 100%; text-align: center; box-sizing: border-box; }
  .form-grid input, .form-grid textarea, .checkout-grid input, .checkout-grid textarea, .checkout-grid select, .search-box input { font-size: 16px; }
  .uniko-pdp-buy { flex-direction: column; }
  .uniko-pdp-qty, .uniko-pdp-atc { width: 100%; box-sizing: border-box; }
  .uniko-pdp-variant-options { display: grid; grid-template-columns: 1fr 1fr; }
  .uniko-pdp-variant-option { width: 100%; height: auto; min-height: 118px; }
  .about-photos { grid-template-columns: 1fr; }
  .uniko-pdp table, .home-compare-section table { display: block; max-width: 100%; overflow-x: auto; }
}
@media (max-width: 380px) {
  .header-tools { gap: 2px; }
  .promo-bar { letter-spacing: 0.04em; }
}
"""


def rewrite(html, prefix):
    html = html.replace('href="/collections/all"', f'href="{prefix}shop.html"')
    html = html.replace('href="/pages/return-and-refund"', f'href="{prefix}returns.html"')
    html = html.replace('href="/pages/shipping"', f'href="{prefix}shipping.html"')
    html = html.replace('href="/pages/contact"', f'href="{prefix}contact.html"')
    html = html.replace('href="/pages/terms-of-services"', f'href="{prefix}terms.html"')
    html = html.replace('href="/cart"', f'href="{prefix}cart.html"')
    html = html.replace('href="#accueil"', f'href="{prefix}index.html"')
    html = html.replace('href="#a-propos"', f'href="{prefix}about.html"')
    html = html.replace('href="#faq"', f'href="{prefix}index.html#faq"')
    html = html.replace('href="#durabilite"', f'href="{prefix}index.html#durabilite"')
    html = html.replace('href="#certifications"', f'href="{prefix}index.html#certifications"')
    html = html.replace('href="#avis"', f'href="{prefix}index.html#avis"')
    html = html.replace('href="#compte"', f'href="{prefix}contact.html"')
    html = re.sub(
        r'href="/products/([a-z0-9-]+)"',
        lambda m: f'href="{prefix}products/{m.group(1)}.html"',
        html,
    )
    if prefix:
        html = html.replace('src="images/', f'src="{prefix}images/')
        html = html.replace("src='images/", f"src='{prefix}images/")
        html = html.replace('srcset="images/', f'srcset="{prefix}images/')
    return html


def clean_section(text, title, image):
    thumb = f'<img class="review-product-thumb" src="{image}" alt="">'
    text = re.sub(
        r"\{%\s*if product\.featured_image\s*%\}.*?\{%\s*endif\s*%\}",
        thumb,
        text,
        flags=re.S,
    )
    text = text.replace("{{ product.title }}", title)
    text = re.sub(r"\{%-?.*?-?%\}", "", text, flags=re.S)
    text = re.sub(r"\{\{.*?\}\}", "", text, flags=re.S)
    text = text.replace('<td class="is-highlight">', '<td>')
    return text


def product_info(p, prefix):
    k = p["keys"]
    who_keys = {
        "For all skin and hair types": "who_all",
        "For who: Women, Girls": "who_women",
        "For who: Men, Women, Kids — the whole family": "who_family",
        "For who: Women (not for pregnant women)": "who_pregnant",
        "For who: Men, Boys": "who_men",
    }
    intro = f'<p class="uniko-pdp-audience" data-i18n="aloe_for">{p["intro"]}</p>' if p.get("intro") else ""
    who = f'<p class="uniko-pdp-audience" data-i18n="{who_keys[p["who"]]}">{p["who"]}</p>' if p["who"] else ""
    size = f'<p class="uniko-pdp-size" data-i18n="pdp_size">{p["size"]}</p>' if p["size"] else ""
    note = f'<p class="order-note">{p["price_note"]}</p>' if p.get("price_note") else ""
    img = prefix + p["image"]
    variants = p.get("variants") or ()
    if variants:
        buttons = []
        for i, v in enumerate(variants):
            pressed = "true" if i == 0 else "false"
            buttons.append(
                f'<button type="button" class="uniko-pdp-variant-option" data-pdp-variant-option data-variant-id="{v["id"]}" aria-pressed="{pressed}">'
                f'<img src="{img}" alt="" width="60" height="60">'
                f'<span data-i18n="{v["key"]}">{v["en"]}</span></button>'
            )
        variant_html = (
            f'<div class="uniko-pdp-variant-picker">'
            f'<p class="uniko-pdp-variant-label" data-pdp-selected-variant>{variants[0]["en"]}</p>'
            f'<div class="uniko-pdp-variant-options" role="group">{"".join(buttons)}</div>'
            f'</div>'
        )
    else:
        variant_html = ""
    return f"""
    <div class="uniko-pdp-info-col">
      <a class="uniko-pdp-back" href="{prefix}shop.html">← <span data-i18n="pdp_back">Back to shop</span></a>
      <p class="uniko-pdp-eyebrow">{p["eyebrow"]}</p>
      <h1 class="uniko-pdp-title" data-product-title="{p["handle"]}">{p["title"]}</h1>
      {intro}
      {who}
      <div class="uniko-pdp-rating" role="img" aria-label="5 out of 5 stars">
        <span class="uniko-pdp-stars" aria-hidden="true">★★★★★</span>
        <span class="uniko-pdp-rating-val">5.0</span>
      </div>
      <div class="uniko-pdp-lead">
        <p data-i18n="{k[0]}">{p["desc_en"]}</p>
        <p class="uniko-pdp-lead-fr" lang="fr" data-i18n="{k[1]}">{p["desc_fr"]}</p>
      </div>
      {size}
      <div class="uniko-pdp-price-block">
        <label class="uniko-currency-picker">
          <span class="uniko-currency-picker-label" data-i18n="currency_label">Pay in</span>
          <select class="uniko-currency-picker-select" data-uniko-currency-select aria-label="Payment currency">
            <option value="USD">USD ($)</option>
            <option value="XOF">Fcfa (XOF)</option>
            <option value="EUR">EUR (€)</option>
            <option value="MAD">Dh (MAD)</option>
          </select>
        </label>
        <p class="uniko-display-price uniko-pdp-price" data-uniko-price-handle="{p["handle"]}" data-pdp-current-price>—</p>
        <p class="uniko-manual-pay-note" data-i18n="manual_pay_note">Pay the checkout total yourself. Delivery depends on the country and is never more than $20. Then upload your receipt.</p>
      </div>
      {note}
      <form class="uniko-pdp-form" data-add-to-cart data-handle="{p["handle"]}" data-title="{p["title"]}" data-usd="{p["usd"]}" data-xof="{p["xof"]}" data-eur="{p["eur"]}" data-mad="{p["mad"]}" data-label="{p["label"]}" data-image="{p["image"]}">
        {variant_html}
        <div class="uniko-pdp-buy">
          <div class="uniko-pdp-qty">
            <button type="button" class="uniko-pdp-qty-btn" data-qty-minus aria-label="Decrease quantity">−</button>
            <input type="number" value="1" min="1" class="uniko-pdp-qty-input" aria-label="Quantity">
            <button type="button" class="uniko-pdp-qty-btn" data-qty-plus aria-label="Increase quantity">+</button>
          </div>
          <button type="submit" class="uniko-pdp-atc"><span data-i18n="pdp_atc">Add to cart</span></button>
        </div>
      </form>
      <div class="uniko-pdp-accordions">
        <details class="uniko-pdp-acc" open>
          <summary data-i18n="pdp_acc_certs">Certifications</summary>
          <div class="uniko-pdp-acc-body"><p data-i18n="pdp_certs_body">Animal test-free and vegan formulas. Sulfate, silicone and paraben free botanical care.</p></div>
        </details>
        <details class="uniko-pdp-acc">
          <summary data-i18n="pdp_acc_how">How to use</summary>
          <div class="uniko-pdp-acc-body">
            <p data-i18n="{k[2]}">{p["how_en"]}</p>
            <p lang="fr" data-i18n="{k[3]}">{p["how_fr"]}</p>
          </div>
        </details>
        <details class="uniko-pdp-acc">
          <summary data-i18n="pdp_acc_ing">Ingredients</summary>
          <div class="uniko-pdp-acc-body">
            <p><strong data-i18n="pdp_ing_label_en">Ingredients:</strong> <span data-i18n="{k[4]}">{p["ing_en"]}</span></p>
            <p lang="fr"><strong data-i18n="pdp_ing_label_fr">Ingrédients :</strong> <span data-i18n="{k[5]}">{p["ing_fr"]}</span></p>
          </div>
        </details>
      </div>
    </div>
    """


def shell(title, body, prefix, desc):
    css = BASE_CSS + "\n" + PDP_CSS + "\n" + EXTRA_CSS
    return f"""<!DOCTYPE html>
<html lang="en" translate="no">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>{title}</title>
  <link rel="icon" type="image/png" href="{prefix}images/brand-logo.png">
  <meta name="description" content="{desc}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
{css}
  </style>
</head>
<body class="uniko-body" data-root="{prefix}">
{chrome(prefix)}
{body}
{rewrite(FOOTER, prefix)}
<script src="{prefix}js/uniko-i18n.js" defer></script>
<script src="{prefix}js/site.js" defer></script>
</body>
</html>
"""


def shop_cards(prefix):
    cards = []
    for p in PRODUCTS:
        cards.append(f"""
        <article class="shop-card" data-search="{p["title"].lower()} {p["handle"]}">
          <a href="{prefix}products/{p["handle"]}.html"><img src="{prefix}{p["image"]}" alt="{p["title"]}"></a>
          <h2><a href="{prefix}products/{p["handle"]}.html" data-product-title="{p["handle"]}">{p["title"]}</a></h2>
          <p class="shop-price uniko-display-price" data-uniko-price-handle="{p["handle"]}">—</p>
          <a class="category-card-shop-btn" href="{prefix}products/{p["handle"]}.html" data-i18n="shop_now">Shop now</a>
        </article>""")
    return "\n".join(cards)


HEADER = extract(INDEX, '<div class="site-top"', "<!-- @uniko-cart-search -->")
FOOTER = extract(INDEX, '<footer class="site-footer"', "</footer>") + "</footer>"
MAIN = extract(INDEX, '<main id="accueil">', "</main>") + "</main>"
MAIN = MAIN.replace(
    'src="images/aloe-vera-shampoo-studio.jpg"',
    'src="images/catalog/aloe-vera-shampoo.png"',
)

empty = '<div class="category-card-media category-card-media--empty" aria-hidden="true"></div>'
for p in PRODUCTS:
    if "category-card-media--empty" not in MAIN:
        break
    if p["handle"] == "aloe-vera-shampoo":
        continue
    MAIN = MAIN.replace(
        empty,
        f'<div class="category-card-media"><img class="category-card-img" src="{p["image"]}" alt="{p["title"]}" width="560" height="700" loading="lazy" decoding="async"></div>',
        1,
    )

MAIN = re.sub(
    r'(<a class="category-card-product-title" href="[^"]*" data-product-title="([^"]+)">.*?</a>)',
    r'\1<p class="category-card-price-now uniko-display-price" data-uniko-price-handle="\2">—</p>',
    MAIN,
    flags=re.S,
)

PICKER = """<label class="uniko-currency-picker uniko-currency-picker--compact">
          <span class="uniko-currency-picker-label" data-i18n="currency_label">Pay in</span>
          <select class="uniko-currency-picker-select" data-uniko-currency-select aria-label="Payment currency">
            <option value="USD">USD ($)</option>
            <option value="XOF">Fcfa (XOF)</option>
            <option value="EUR">EUR (€)</option>
            <option value="MAD">Dh (MAD)</option>
          </select>
        </label>"""


def drawer_html(prefix):
    guide = {
        p["handle"]: {"USD": p["usd"], "XOF": p["xof"], "EUR": p["eur"], "MAD": p["mad"]}
        for p in PRODUCTS
    }
    return f"""
<script type="application/json" id="uniko-price-guide">{json.dumps(guide)}</script>
<div class="uniko-cart-drawer" id="uniko-cart-drawer" hidden>
  <button type="button" class="uniko-cart-backdrop" data-uniko-close-cart aria-label="Close cart"></button>
  <aside class="uniko-cart-panel" role="dialog" aria-modal="true" aria-labelledby="uniko-cart-title">
    <div class="uniko-cart-head">
      <h2 id="uniko-cart-title" data-i18n="cart_title">Your cart</h2>
      <button type="button" class="uniko-cart-close" data-uniko-close-cart aria-label="Close cart">×</button>
    </div>
    <div class="uniko-cart-body" data-cart-items></div>
    <div class="uniko-cart-foot" data-cart-foot hidden>
      <p class="uniko-cart-subtotal"><span data-i18n="cart_subtotal">Subtotal</span> <strong data-cart-subtotal>—</strong></p>
      {PICKER}
      <p class="uniko-cart-pay-note" data-i18n="cart_pay_note">Delivery is added at checkout from your country, and it is never more than $20. You pay that total yourself, then upload the receipt.</p>
      <a class="uniko-cart-checkout" href="{prefix}cart.html" data-i18n="cart_view">View cart</a>
      <a class="uniko-cart-checkout uniko-cart-checkout--primary" href="{prefix}checkout.html" data-i18n="cart_checkout">Checkout</a>
    </div>
  </aside>
</div>
"""


def chrome(prefix):
    return rewrite(HEADER, prefix) + drawer_html(prefix)


def square_product(source, dest):
    im = Image.open(source).convert("RGB")
    pixels = im.load()
    w, h = im.size
    min_x, min_y, max_x, max_y = w, h, 0, 0
    found = False
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            r, g, b = pixels[x, y]
            if r < 246 or g < 246 or b < 246:
                found = True
                if x < min_x:
                    min_x = x
                if y < min_y:
                    min_y = y
                if x > max_x:
                    max_x = x
                if y > max_y:
                    max_y = y
    if not found:
        crop = im
    else:
        pad = 8
        crop = im.crop((
            max(0, min_x - pad),
            max(0, min_y - pad),
            min(w, max_x + pad + 1),
            min(h, max_y + pad + 1),
        ))
    side = 800
    fit = int(side * 0.88)
    crop.thumbnail((fit, fit), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (side, side), (255, 255, 255))
    canvas.paste(crop, ((side - crop.width) // 2, (side - crop.height) // 2))
    out = dest.with_suffix(".jpg")
    canvas.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    if dest.resolve() != out.resolve() and dest.exists():
        dest.unlink()
    return out


def shrink_jpeg(path, max_side, quality, min_bytes=180_000):
    if not path.exists() or path.stat().st_size < min_bytes:
        return
    im = Image.open(path).convert("RGB")
    if max(im.size) <= max_side and path.stat().st_size < 220_000:
        return
    im.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
    im.save(path, "JPEG", quality=quality, optimize=True, progressive=True)


def copy_assets():
    SITE.mkdir(parents=True, exist_ok=True)
    if not (SITE / "images").exists():
        shutil.copytree(ROOT / "images", SITE / "images")
    posters = SITE / "images" / "posters"
    posters.mkdir(exist_ok=True)
    home = ROOT / "Home page images"
    if home.exists():
        for f in home.iterdir():
            if f.is_file():
                shutil.copy2(f, posters / f.name)
    shots = SITE / "images" / "product-shots"
    shots.mkdir(exist_ok=True)
    prod = ROOT / "product images"
    if prod.exists():
        for f in prod.iterdir():
            if f.is_file():
                shutil.copy2(f, shots / f.name)
    catalog = SITE / "images" / "catalog"
    catalog.mkdir(exist_ok=True)
    for p in PRODUCTS:
        src = p.get("copy_from")
        if not src:
            continue
        source = ROOT / src
        if source.exists():
            ext = source.suffix.lower()
            dest_name = f'{p["handle"]}{ext}'
            copied = catalog / dest_name
            shutil.copy2(source, copied)
            saved = square_product(copied, copied)
            p["image"] = f"images/catalog/{saved.name}"
    shrink_jpeg(SITE / "images" / "hero-banner-desktop.jpg", 1600, 78)
    shrink_jpeg(SITE / "images" / "hero-banner-mobile.jpg", 1000, 76)
    orbit = SITE / "images" / "orbit"
    if orbit.exists():
        for photo in orbit.glob("*.jpg"):
            shrink_jpeg(photo, 900, 76, min_bytes=90_000)
    (SITE / "js").mkdir(exist_ok=True)
    shutil.copy2(ROOT / "assets" / "uniko-i18n.js", SITE / "js" / "uniko-i18n.js")
    orders = SITE / "orders"
    orders.mkdir(exist_ok=True)
    (orders / ".htaccess").write_text("Require all denied\n", encoding="utf-8")
    (orders / ".gitkeep").write_text("", encoding="utf-8")


def write_js():
    catalog = json.dumps({p["handle"]: p["image"] for p in PRODUCTS}, ensure_ascii=False)
    js = r"""
(function () {
  const KEY = "uniko-cart";
  const root = document.body.getAttribute("data-root") || "";
  const CATALOG = __CATALOG__;
  const uiLang = () => {
    try { return localStorage.getItem("uniko-lang") === "fr" ? "fr" : "en"; } catch (e) { return "en"; }
  };
  const tr = (en, fr) => uiLang() === "fr" ? fr : en;

  const imageSrc = (item) => {
    const path = (CATALOG[item.handle] || item.image || "").replace(/^\.\.\//, "");
    return path ? root + path : "";
  };
  const readCart = () => {
    let items = [];
    try { items = JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { items = []; }
    let changed = false;
    items.forEach((item) => {
      const fresh = CATALOG[item.handle];
      if (fresh && item.image !== fresh) {
        item.image = fresh;
        changed = true;
      }
    });
    if (changed) localStorage.setItem(KEY, JSON.stringify(items));
    return items;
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
  const GIFT_EVERY = 2;
  const giftItem = { handle: "yiri-soap" };
  const giftQty = (items) => Math.floor(items.reduce((sum, item) => sum + item.qty, 0) / GIFT_EVERY);
  const giftTitle = () => tr("YIRI Soap", "Savon YIRI");
  const giftTag = () => tr("Free gift", "Cadeau offert");
  const freeText = () => tr("Free", "Offert");
  const drawerGift = (items) => giftQty(items) ? `
      <article class="uniko-cart-line is-gift">
        <span class="uniko-cart-thumb"><img src="${imageSrc(giftItem)}" alt="${giftTitle()}"></span>
        <div>
          <span class="gift-tag">${giftTag()}</span><br>
          <span class="uniko-cart-line-title">${giftTitle()} \u00d7 ${giftQty(items)}</span>
          <p class="uniko-cart-line-price">${freeText()}</p>
        </div>
      </article>` : "";
  const cartGift = (items) => giftQty(items) ? `
      <article class="cart-line is-gift">
        <img src="${imageSrc(giftItem)}" alt="${giftTitle()}">
        <div>
          <span class="gift-tag">${giftTag()}</span>
          <h2>${giftTitle()} \u00d7 ${giftQty(items)}</h2>
        </div>
        <strong>${freeText()}</strong>
      </article>` : "";
  const SHIP_USD = {
    "Mali": 8,
    "Burkina Faso": 12, "Senegal": 12, "Côte d'Ivoire": 12, "Guinea": 12, "Niger": 12, "Benin": 12, "Togo": 12, "Mauritania": 12,
    "Morocco": 14,
    "France": 16, "Belgium": 16, "Spain": 16, "Germany": 16, "Italy": 16, "Netherlands": 16, "United Kingdom": 16,
    "United States": 20, "Canada": 20, "United Arab Emirates": 20, "Saudi Arabia": 20, "Other": 20
  };
  const PAY_TO = {
    "Orange Money": "+223 90 35 85 45",
    "Bank account": "4862 0800 2504 6856",
    "PayPal": "amirtech754@gmail.com"
  };
  const shipMoney = (usd, currency) => {
    if (currency === "XOF") return Math.round(usd * 5000 / 10.85);
    if (currency === "EUR") return Math.round(usd * 8.9 / 10.85 * 100) / 100;
    if (currency === "MAD") return Math.round(usd * 75 / 10.85);
    return usd;
  };
  const deliveryCountry = () => {
    const el = document.getElementById("delivery-country");
    return el && SHIP_USD[el.value] != null ? el.value : "";
  };

  const lineId = (item) => item.variant ? item.handle + "::" + item.variant : item.handle;
  const lineTitle = (item) => {
    if (item.variant === "lock") return item.title + " — " + tr("Shampo For Lock", "Shampoing pour locks");
    if (item.variant === "natural") return item.title + " — " + tr("Shampo For Natural", "Shampoing pour cheveux naturels");
    return item.title;
  };
  const syncVariantLabel = () => {
    document.querySelectorAll("[data-pdp-variant-option][aria-pressed='true']").forEach((btn) => {
      const label = btn.closest(".uniko-pdp-variant-picker")?.querySelector("[data-pdp-selected-variant]");
      const name = btn.querySelector("span")?.textContent || "";
      if (label && name) label.textContent = name;
    });
  };
  document.querySelectorAll("[data-pdp-variant-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".uniko-pdp-variant-options");
      group?.querySelectorAll("[data-pdp-variant-option]").forEach((other) => {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
      syncVariantLabel();
    });
  });

  const changeQty = (id, delta) => {
    const next = readCart().flatMap((item) => {
      if (lineId(item) !== id) return [item];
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
      wrap.innerHTML = '<p class="uniko-cart-empty">' + tr("Your cart is empty.", "Votre panier est vide.") + '</p>';
      if (foot) foot.hidden = true;
      return;
    }
    if (foot) foot.hidden = false;
    if (subtotal) subtotal.textContent = formatMoney(subtotalOf(items), currency);
    wrap.innerHTML = items.map((item) => `
      <article class="uniko-cart-line">
        <a class="uniko-cart-thumb" href="${root}products/${item.handle}.html"><img src="${imageSrc(item)}" alt="${item.title}"></a>
        <div>
          <a class="uniko-cart-line-title" href="${root}products/${item.handle}.html">${lineTitle(item)}</a>
          <p class="uniko-cart-line-price">${formatMoney(unitOf(item, currency) * item.qty, currency)}</p>
          <div class="uniko-cart-line-qty">
            <button type="button" data-drawer-dec="${lineId(item)}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-drawer-inc="${lineId(item)}" aria-label="Increase quantity">+</button>
            <button type="button" class="uniko-cart-remove" data-drawer-remove="${lineId(item)}">${tr("Remove", "Retirer")}</button>
          </div>
        </div>
      </article>`).join("") + drawerGift(items);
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
      const qty = Math.max(1, Number(form.querySelector(".uniko-pdp-qty-input")?.value || 1));
      const items = readCart();
      const handle = form.getAttribute("data-handle");
      const picked = form.querySelector("[data-pdp-variant-option][aria-pressed='true']");
      const variant = picked ? picked.getAttribute("data-variant-id") : "";
      const found = items.find((item) => item.handle === handle && (item.variant || "") === variant);
      if (found) found.qty += qty;
      else items.push({
        handle,
        variant,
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
      box.innerHTML = '<p>' + tr("Your cart is empty.", "Votre panier est vide.") + '</p>';
      document.getElementById("cart-total").textContent = "";
      return;
    }
    box.innerHTML = items.map((item) => `
      <article class="cart-line">
        <img src="${imageSrc(item)}" alt="${item.title}">
        <div>
          <h2>${lineTitle(item)}</h2>
          <p class="shop-price">${formatMoney(unitOf(item, currency), currency)} ${tr("each", "l'unité")}</p>
          <div class="cart-qty">
            <button type="button" data-cart-dec="${lineId(item)}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${lineId(item)}">+</button>
            <button type="button" class="cart-remove" data-cart-remove="${lineId(item)}">${tr("Remove", "Retirer")}</button>
          </div>
        </div>
        <strong>${formatMoney(unitOf(item, currency) * item.qty, currency)}</strong>
      </article>`).join("") + cartGift(items);
    document.getElementById("cart-total").textContent = tr("Subtotal", "Sous-total") + ": " + formatMoney(subtotalOf(items), currency);
    box.querySelectorAll("[data-cart-inc], [data-cart-dec], [data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const handle = btn.getAttribute("data-cart-inc") || btn.getAttribute("data-cart-dec") || btn.getAttribute("data-cart-remove");
        changeQty(handle, btn.hasAttribute("data-cart-remove") ? null : (btn.hasAttribute("data-cart-inc") ? 1 : -1));
      });
    });
  };

  const quoteOf = (items) => {
    const currency = getCurrency();
    const country = deliveryCountry();
    const sub = subtotalOf(items);
    const shipUsd = country ? SHIP_USD[country] : null;
    const ship = shipUsd == null ? null : shipMoney(shipUsd, currency);
    return { currency, country, sub, ship, total: ship == null ? null : sub + ship };
  };

  const summaryOf = (items) => {
    const quote = quoteOf(items);
    const lines = items.map((item) =>
      lineTitle(item) + " x " + item.qty + "\n  " + formatMoney(unitOf(item, quote.currency) * item.qty, quote.currency) + "\n  Guide: " + item.label
    );
    if (giftQty(items)) lines.push("FREE GIFT: YIRI Soap x " + giftQty(items));
    let text = lines.join("\n\n") + "\n\nPay in: " + quote.currency + "\nProducts: " + formatMoney(quote.sub, quote.currency);
    if (quote.ship == null) return text + "\nDelivery: country not selected";
    return text + "\nDelivery to " + quote.country + ": " + formatMoney(quote.ship, quote.currency) + "\nTotal to pay: " + formatMoney(quote.total, quote.currency);
  };

  const renderCheckout = () => {
    const box = document.getElementById("checkout-summary");
    if (!box) return;
    const items = readCart();
    if (!items.length) {
      box.innerHTML = '<p>' + tr("Your cart is empty.", "Votre panier est vide.") + ' <a href="' + root + 'shop.html">' + tr("Shop products", "Voir la boutique") + '</a></p>';
      return;
    }
    const quote = quoteOf(items);
    const rows = items.map((item) => "<p><strong>" + lineTitle(item) + "</strong> × " + item.qty + " — " + formatMoney(unitOf(item, quote.currency) * item.qty, quote.currency) + "</p>").join("");
    const totals = quote.ship == null
      ? "<p>" + tr("Choose your delivery country to see the delivery fee and the total.", "Choisissez le pays de livraison pour voir les frais et le total.") + "</p>"
      : "<p>" + tr("Products", "Produits") + ": " + formatMoney(quote.sub, quote.currency) + "</p><p>" + tr("Delivery to", "Livraison vers") + " " + quote.country + ": " + formatMoney(quote.ship, quote.currency) + "</p><p class=\"is-total\">" + tr("Total to pay", "Total à payer") + ": " + formatMoney(quote.total, quote.currency) + "</p>";
    const gift = giftQty(items) ? "<p><strong>" + giftTitle() + "</strong> \u00d7 " + giftQty(items) + " \u2014 " + giftTag() + "</p>" : "";
    box.innerHTML = rows + gift + totals;
  };
  document.getElementById("delivery-country")?.addEventListener("change", renderCheckout);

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

  const SLIP_MAX = 8 * 1024 * 1024;

  async function prepareSlip(file) {
    const name = file.name || "receipt";
    const okType = /image\/(jpeg|jpg|pjpeg|png|webp|gif|heic|heif|bmp)|application\/pdf/i.test(file.type || "") || /\.(jpe?g|png|webp|gif|heic|heif|bmp|pdf)$/i.test(name);
    if (!okType) throw new Error("type");
    if (file.size > SLIP_MAX) throw new Error("size");
    if (!/^image\//i.test(file.type || "") || /gif|pdf/i.test(file.type || "")) return file;
    try {
      const bmp = await createImageBitmap(file);
      const max = 1600;
      let w = bmp.width;
      let h = bmp.height;
      if (w > max || h > max) {
        const scale = Math.min(max / w, max / h);
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(bmp, 0, 0, w, h);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
      if (!blob || !blob.size) return file;
      return new File([blob], name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
    } catch (error) {
      return file;
    }
  }

  async function hostSlip(file) {
    const tryHost = async (url, fill) => {
      const body = new FormData();
      fill(body);
      const res = await fetch(url, { method: "POST", body });
      const text = await res.text();
      try {
        const data = JSON.parse(text);
        const hosted = data && data.data && (data.data.url || data.data.display_url);
        if (hosted) return String(hosted).replace("://tmpfiles.org/", "://tmpfiles.org/dl/");
      } catch (error) {}
      const trimmed = String(text || "").trim();
      if (/^https?:\/\//i.test(trimmed) && trimmed.length < 400) return trimmed;
      return "";
    };
    try {
      const catbox = await tryHost("https://catbox.moe/user/api.php", (body) => {
        body.append("reqtype", "fileupload");
        body.append("fileToUpload", file);
      });
      if (catbox) return catbox;
    } catch (error) {}
    try {
      return await tryHost("https://tmpfiles.org/api/v1/upload", (body) => body.append("file", file));
    } catch (error) {
      return "";
    }
  }

  function postReceiptCopy(payload, file) {
    try {
      let iframe = document.getElementById("uniko-mail-frame");
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.id = "uniko-mail-frame";
        iframe.name = "uniko-mail-frame";
        iframe.setAttribute("style", "position:absolute;width:0;height:0;border:0;overflow:hidden");
        document.body.appendChild(iframe);
      }
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://formsubmit.co/unikobeauties@gmail.com";
      form.enctype = "multipart/form-data";
      form.target = "uniko-mail-frame";
      const add = (name, value) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value == null ? "" : String(value);
        form.appendChild(input);
      };
      add("_subject", payload.subject);
      add("_captcha", "false");
      add("_template", "table");
      add("_next", "https://unikobeauties.com/thank-you.html");
      Object.keys(payload.fields).forEach((key) => add(key, payload.fields[key]));
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.name = "attachment";
      const transfer = new DataTransfer();
      transfer.items.add(file);
      fileInput.files = transfer.files;
      form.appendChild(fileInput);
      document.body.appendChild(form);
      form.submit();
      setTimeout(() => form.remove(), 12000);
    } catch (error) {}
  }

  async function sendMail(payload) {
    if (payload.file) {
      payload.file = await prepareSlip(payload.file);
      const hosted = await hostSlip(payload.file);
      payload.fields.payment_slip = hosted || payload.file.name;
      postReceiptCopy(payload, payload.file);
    }

    const endpoint = root + "send-order.php";
    try {
      const phpBody = new FormData();
      phpBody.append("payload", JSON.stringify({
        type: payload.type,
        orderNo: payload.orderNo,
        subject: payload.subject,
        email: payload.email,
        fields: payload.fields
      }));
      if (payload.file) phpBody.append("slip", payload.file, payload.file.name);
      const phpRes = await fetch(endpoint, { method: "POST", body: phpBody });
      const phpData = await phpRes.json().catch(() => null);
      if (phpRes.ok && phpData && phpData.ok) return phpData;
    } catch (error) {}

    const body = new FormData();
    body.append("_subject", payload.subject);
    body.append("_captcha", "false");
    body.append("_template", "table");
    body.append("_replyto", payload.email || "unikobeauties@gmail.com");
    Object.keys(payload.fields).forEach((key) => body.append(key, payload.fields[key] == null ? "" : String(payload.fields[key])));
    body.append("_gotcha", "");
    let res;
    try {
      res = await fetch("https://flowform.to/unikobeauties@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body
      });
    } catch (error) {
      throw new Error("Email service is not reachable.");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success !== true) {
      throw new Error(data.message || "Email service did not accept the order.");
    }
    return { ok: true, order: payload.orderNo, via: "flowform" };
  }

  const mailError = (error) => {
    if (error && error.message === "type") return tr("Use a JPG, PNG, WebP, GIF or PDF of the payment slip.", "Utilisez un JPG, PNG, WebP, GIF ou PDF du reçu.");
    if (error && error.message === "size") return tr("The payment slip is too large. Use a photo or PDF under 8 MB.", "Le reçu est trop lourd. Utilisez une photo ou un PDF de moins de 8 Mo.");
    return tr("We could not send the email. Please try again, or email unikobeauties@gmail.com.", "L'e-mail n'a pas pu être envoyé. Réessayez, ou écrivez à unikobeauties@gmail.com.");
  };

  const checkout = document.getElementById("checkout-form");
  checkout?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("checkout-status");
    const items = readCart();
    if (!items.length) {
      status.hidden = false;
      status.textContent = tr("Add a product before placing an order.", "Ajoutez un produit avant de commander.");
      status.className = "form-status is-error";
      return;
    }
    const formData = new FormData(checkout);
    const data = Object.fromEntries(formData.entries());
    const slip = formData.get("slip");
    const file = slip && slip.size ? slip : null;
    if (!file || !file.size) {
      status.hidden = false;
      status.textContent = tr("Pay the total first, then upload a photo of the receipt.", "Payez d'abord le total, puis téléversez une photo du reçu.");
      status.className = "form-status is-error";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      status.hidden = false;
      status.textContent = tr("The payment slip is too large. Use a photo or PDF under 8 MB.", "Le reçu est trop lourd. Utilisez une photo ou un PDF de moins de 8 Mo.");
      status.className = "form-status is-error";
      return;
    }
    const quote = quoteOf(items);
    if (quote.ship == null) {
      status.hidden = false;
      status.textContent = tr("Choose the delivery country so the total can be calculated.", "Choisissez le pays de livraison pour calculer le total.");
      status.className = "form-status is-error";
      return;
    }
    const orderNo = "UB" + Date.now().toString().slice(-10);
    const text = summaryOf(items);
    status.hidden = false;
    status.textContent = tr("Sending your order…", "Envoi de la commande…");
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
          paid_to: PAY_TO[data.payment] || "",
          delivery_fee: formatMoney(quote.ship, quote.currency),
          total_paid: formatMoney(quote.total, quote.currency),
          notes: data.notes || "",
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
    status.textContent = tr("Sending…", "Envoi…");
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
      status.textContent = tr("Thank you. Your message has been sent.", "Merci. Votre message a été envoyé.");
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
      status.textContent = tr("Choose the payment slip photo or PDF first.", "Choisissez d'abord la photo ou le PDF du reçu.");
      status.className = "form-status is-error";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      status.hidden = false;
      status.textContent = tr("The payment slip is too large. Use a photo or PDF under 8 MB.", "Le reçu est trop lourd. Utilisez une photo ou un PDF de moins de 8 Mo.");
      status.className = "form-status is-error";
      return;
    }
    status.hidden = false;
    status.textContent = tr("Sending your payment slip…", "Envoi du reçu…");
    status.className = "form-status";
    try {
      await sendMail({
        type: "slip",
        orderNo: data.order_number,
        subject: "Uniko Beauties payment slip " + data.order_number,
        email: data.email,
        file,
        fields: {
          name: data.email,
          order_number: data.order_number,
          email: data.email,
          message: "Customer says this order is paid. Open the receipt photo in this email."
        }
      });
      slipForm.reset();
      if (data.order_number) document.getElementById("slip-order").value = data.order_number;
      status.textContent = tr("Payment slip sent. We will confirm the payment by email.", "Reçu envoyé. Nous confirmerons le paiement par e-mail.");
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
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem("uniko-last-order") || "null"); } catch (e) {}
  if (thanks && saved) {
    const slipOrder = document.getElementById("slip-order");
    const slipEmail = document.getElementById("slip-email");
    if (slipOrder) slipOrder.value = saved.orderNo || "";
    if (slipEmail && saved.email) slipEmail.value = saved.email;
  }
  const paintThanks = () => {
    if (!thanks || !saved) return;
    thanks.innerHTML = "<p>" + tr("Order", "Commande") + " <strong>" + saved.orderNo + "</strong> " + tr("for", "pour") + " " + saved.name + ".</p><p>" + tr("We received your details and payment receipt. We will email you when the payment is confirmed and the parcel is prepared.", "Nous avons reçu vos informations et le reçu. Nous vous écrirons quand le paiement sera confirmé et le colis préparé.") + "</p><p>" + tr("If the receipt photo did not go through, send it again below.", "Si la photo du reçu n'est pas partie, renvoyez-la ci-dessous.") + "</p>";
  };

  const refresh = () => {
    syncVariantLabel();
    paintCount();
    updatePriceNodes();
    renderDrawer();
    renderCart();
    renderCheckout();
    paintThanks();
  };
  refresh();
  document.addEventListener("uniko-lang", refresh);
})();
"""
    (SITE / "js" / "site.js").write_text(js.replace("__CATALOG__", catalog), encoding="utf-8")


def write_php():
    (SITE / "send-order.php").write_text(r"""<?php
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'POST only']);
  exit;
}
$data = [];
if (!empty($_POST['payload'])) {
  $data = json_decode((string)$_POST['payload'], true);
} else {
  $data = json_decode((string)file_get_contents('php://input'), true);
}
if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Invalid order']);
  exit;
}
$fields = isset($data['fields']) && is_array($data['fields']) ? $data['fields'] : [];
$email = trim((string)($fields['email'] ?? ''));
$name = trim((string)($fields['name'] ?? ''));
if ($name === '') {
  $name = $email;
}
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Name and a valid email are required.']);
  exit;
}
$orderNo = preg_replace('/[^A-Za-z0-9]/', '', (string)($data['orderNo'] ?? 'UB'));
$subject = trim((string)($data['subject'] ?? 'Uniko Beauties order'));
$lines = "Order / message: $orderNo\n";
foreach ($fields as $key => $value) {
  $clean = str_replace(["\r", "\n"], [' ', ' '], trim((string)$value));
  if ($key === 'order_details') {
    $lines .= "\n" . trim((string)$value) . "\n";
  } else {
    $lines .= ucfirst(str_replace('_', ' ', $key)) . ": $clean\n";
  }
}
$to = 'unikobeauties@gmail.com';
$from = 'Uniko Beauties <unikobeauties@gmail.com>';
$slipPath = '';
$slipName = '';
$slipMime = '';
if (!empty($_FILES['slip']['tmp_name']) && is_uploaded_file($_FILES['slip']['tmp_name'])) {
  if ((int)$_FILES['slip']['size'] <= 8 * 1024 * 1024) {
    $slipPath = $_FILES['slip']['tmp_name'];
    $slipName = preg_replace('/[^A-Za-z0-9._-]/', '_', (string)$_FILES['slip']['name']);
    $finfo = function_exists('finfo_open') ? finfo_open(FILEINFO_MIME_TYPE) : false;
    $slipMime = $finfo ? (string)finfo_file($finfo, $slipPath) : (string)$_FILES['slip']['type'];
    if ($finfo) {
      finfo_close($finfo);
    }
    $okMime = preg_match('#^(image/(jpeg|png|webp|gif|heic|heif|bmp)|application/pdf)$#i', $slipMime);
    if (!$okMime) {
      $slipPath = '';
    }
  }
}
if ($slipPath !== '') {
  $boundary = 'uniko_' . bin2hex(random_bytes(12));
  $encoded = chunk_split(base64_encode((string)file_get_contents($slipPath)));
  $isImage = (bool)preg_match('#^image/#i', $slipMime);
  $html = '<pre style="font-family:sans-serif;white-space:pre-wrap">' . htmlspecialchars($lines, ENT_QUOTES, 'UTF-8') . '</pre>';
  if ($isImage) {
    $html .= '<p><img src="cid:uniko-slip" alt="Payment slip" style="max-width:640px;width:100%;height:auto;border:1px solid #ddd"></p>';
  }
  $body = "--$boundary\r\nContent-Type: multipart/alternative; boundary=alt_$boundary\r\n\r\n";
  $body .= "--alt_$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n$lines\r\n";
  $body .= "--alt_$boundary\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n$html\r\n";
  $body .= "--alt_$boundary--\r\n";
  $disp = $isImage ? "inline" : "attachment";
  $cid = $isImage ? "\r\nContent-ID: <uniko-slip>" : "";
  $body .= "--$boundary\r\nContent-Type: $slipMime; name=\"$slipName\"\r\nContent-Transfer-Encoding: base64$cid\r\nContent-Disposition: $disp; filename=\"$slipName\"\r\n\r\n$encoded\r\n--$boundary--";
  $headers = "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=$boundary\r\nFrom: $from\r\nReply-To: $email\r\n";
  $mailed = @mail($to, $subject, $body, $headers);
} else {
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nFrom: $from\r\nReply-To: $email\r\n";
  $mailed = @mail($to, $subject, $lines, $headers);
}
$dir = __DIR__ . '/orders';
if (!is_dir($dir)) {
  mkdir($dir, 0755, true);
}
$csv = $dir . '/orders.csv';
$newFile = !file_exists($csv);
$fp = fopen($csv, 'ab');
if ($fp) {
  if ($newFile) {
    fputcsv($fp, ['time', 'number', 'name', 'email', 'phone', 'details']);
  }
  fputcsv($fp, [
    date('c'),
    $orderNo,
    $name,
    $email,
    (string)($fields['phone'] ?? ''),
    (string)($fields['order_details'] ?? $fields['message'] ?? '')
  ]);
  fclose($fp);
}
echo json_encode(['ok' => true, 'order' => $orderNo, 'mailed' => (bool)$mailed]);
""", encoding="utf-8")


def main():
    copy_assets()
    global MAIN
    for p in PRODUCTS:
        MAIN = re.sub(
            rf'src="images/catalog/{re.escape(p["handle"])}\.[A-Za-z0-9]+"',
            f'src="{p["image"]}"',
            MAIN,
        )
    write_js()
    write_php()

    home = shell(
        "Uniko Beauties",
        rewrite(MAIN, ""),
        "",
        "Uniko Beauties: botanical hair, face, beard and body care with aloe vera.",
    )
    (SITE / "index.html").write_text(home, encoding="utf-8")

    pages = {
        "shop.html": ("Shop", f'<main class="page-wrap"><h1 class="page-title" data-i18n="shop_h1">Shop natural products</h1><div class="shop-grid">{shop_cards("")}</div></main>'),
        "search.html": ("Search", f'<main class="page-wrap"><h1 class="page-title" data-i18n="search_h1">Search</h1><div class="search-box"><input id="site-search" type="search" placeholder="Search products" aria-label="Search products" data-i18n-placeholder="page_search_ph" data-i18n-aria="page_search_label"></div><div class="search-grid shop-grid">{shop_cards("")}</div></main>'),
        "about.html": ("About", """<main class="page-wrap policy">
          <h1 class="page-title" data-i18n="about_h1">About Uniko Beauties</h1>
          <p data-i18n="about_p1">Uniko Beauties is botanical hair, face, beard and body care built around aloe vera and plant butters. The range includes YIRI Soap, Facial Spray, Rajel Beard Spray, Hair Milk Goldy Treasure, Queeny Lotion, Mask Pouss+ 2 in 1, Detangling cream, Xtremely Pretty Spray, Aloe vera shampoo and Moisturizing Balm.</p>
          <p data-i18n="about_p2">Formulas are made without sulfates, silicones and parabens. Always read the product page: some rituals are for the whole family, some are for women and girls, Rajel Beard Spray is for men and boys, and Queeny Lotion is not for pregnant women.</p>
          <p><span data-i18n="about_q">Questions:</span> <a href="mailto:unikobeauties@gmail.com">unikobeauties@gmail.com</a> <span data-i18n="about_or">or</span> <a href="https://wa.me/22390358545">+223 90 35 85 45</a>.</p>
          <div class="about-photos">
            <img src="images/sustainability-impact-hd.jpg" alt="Botanical leaves and aloe" data-i18n-alt="about_alt1">
            <img src="images/orbit/organic-aloe-pot.jpg" alt="Aloe vera plant" data-i18n-alt="about_alt2">
            <img src="images/orbit/organic-wet-leaves.jpg" alt="Fresh aloe leaves" data-i18n-alt="about_alt3">
          </div>
        </main>"""),
        "contact.html": ("Contact", """<main class="page-wrap policy">
          <h1 class="page-title" data-i18n="contact_title">Contact</h1>
          <p data-i18n="contact_intro">Write to us about an order, a product or a return. We reply by email.</p>
          <p><a href="mailto:unikobeauties@gmail.com">unikobeauties@gmail.com</a><br><a href="https://wa.me/22390358545">+223 90 35 85 45</a></p>
          <form id="contact-form" class="form-grid">
            <label><span data-i18n="fld_name">Name</span><input name="name" required autocomplete="name"></label>
            <label><span data-i18n="fld_email">Email</span><input name="email" type="email" required autocomplete="email"></label>
            <label><span data-i18n="fld_phone">Phone</span><input name="phone" type="tel" autocomplete="tel"></label>
            <label><span data-i18n="fld_message">Message</span><textarea name="message" rows="6" required></textarea></label>
            <button type="submit" data-i18n="contact_send">Send</button>
          </form>
          <p id="contact-status" class="form-status" hidden></p>
        </main>"""),
        "shipping.html": ("Shipping", """<main class="page-wrap policy">
          <h1 class="page-title" data-i18n="ship_h1">Shipping</h1>
          <p data-i18n="ship_intro">We send Uniko Beauties orders to the address you enter at checkout.</p>
          <h2 data-i18n="ship_h_charges">Delivery charges</h2>
          <p data-i18n="ship_charges">Delivery is shown at checkout and depends on the country. It is never more than $20. Mali is $8, nearby West Africa is $12, Morocco is $14, Europe and the United Kingdom are $16, and other countries are $20. It's an estimation as it could be less or more $ depending on the country/city. The checkout total is the amount to pay.</p>
          <h2 data-i18n="ship_h_time">Delivery time</h2>
          <p data-i18n="ship_time">We prepare the order after payment is confirmed. The time we send is an estimate, not a guaranteed day. The carrier may take longer on weekends and public holidays.</p>
          <h2 data-i18n="ship_h_track">Tracking</h2>
          <p data-i18n="ship_track">When the carrier gives a tracking number, it is sent to the email on the order.</p>
          <h2 data-i18n="ship_h_address">Address</h2>
          <p data-i18n="ship_address">Check the name, phone and address before you place the order. If a parcel comes back because the address was wrong, a new delivery fee can apply.</p>
          <h2 data-i18n="ship_h_damage">Damaged or missing</h2>
          <p data-i18n="ship_damage">If the parcel arrives damaged, leaking, or with the wrong product, contact us within 2 days with your order number and photos. We replace it or refund it.</p>
          <p><a href="returns.html" data-i18n="ship_returns_link">Returns &amp; refunds</a></p>
        </main>"""),
        "returns.html": ("Returns", """<main class="page-wrap policy">
          <h1 class="page-title" data-i18n="ret_h1">Returns &amp; refunds</h1>
          <p data-i18n="ret_intro">If an Uniko Beauties order is not right, you can ask for a return within the time below. Write to us before you send anything back.</p>
          <h2 data-i18n="ret_h_time">Time limit</h2>
          <p data-i18n="ret_time">You have 14 days from the day the order arrives to request a return.</p>
          <h2 data-i18n="ret_h_accept">What we accept</h2>
          <p data-i18n="ret_accept">The product must be unused and unopened, in its original packaging, with the seal intact. Include your order number.</p>
          <h2 data-i18n="ret_h_no">What we cannot take back</h2>
          <p data-i18n="ret_no">Opened or used hair, face, beard and body products cannot be returned, for hygiene. A product damaged by use after opening is not refunded.</p>
          <h2 data-i18n="ret_h_damage">Damaged or wrong item</h2>
          <p data-i18n="ret_damage">If the parcel arrives damaged or leaking, or the product is not what you ordered, contact us within 2 days with your order number and photos. We replace the item or refund it, and we cover the return.</p>
          <h2 data-i18n="ret_h_how">How to ask for a return</h2>
          <p data-i18n="ret_how">Send your order number by email or WhatsApp. We confirm whether the return is accepted and tell you the next step. Do not post the parcel until we confirm.</p>
          <p><a href="mailto:unikobeauties@gmail.com">unikobeauties@gmail.com</a> · <a href="https://wa.me/22390358545">+223 90 35 85 45</a></p>
          <h2 data-i18n="ret_h_refund">Refunds</h2>
          <p data-i18n="ret_refund">After we receive and check the return, the refund goes back to the original payment method within 14 days. Delivery fees you paid are refunded only when the mistake is ours. Return postage is yours to pay, unless the item is damaged, wrong or faulty.</p>
        </main>"""),
        "terms.html": ("Terms", """<main class="page-wrap policy">
          <h1 class="page-title" data-i18n="terms_h1">Terms of service</h1>
          <p data-i18n="terms_updated">Last updated 25 November 2026.</p>
          <p data-i18n="terms_intro">These terms cover shopping on the Uniko Beauties website. By placing an order, you agree to them.</p>
          <h2 data-i18n="terms_h_store">The store</h2>
          <p><span data-i18n="terms_store">Uniko Beauties sells botanical hair, face, beard and body products. Questions go to</span> <a href="mailto:unikobeauties@gmail.com">unikobeauties@gmail.com</a> <span data-i18n="about_or">or</span> <a href="https://wa.me/22390358545">+223 90 35 85 45</a>.</p>
          <h2 data-i18n="terms_h_orders">Orders</h2>
          <p data-i18n="terms_orders">An order is confirmed when you receive the order email. We may cancel an order if a product is out of stock, the payment does not go through, or the details look incorrect. If we cancel, you are not charged, or any payment already taken is refunded.</p>
          <h2 data-i18n="terms_h_pay">Prices and payment</h2>
          <p data-i18n="terms_pay">The checkout total is the product price plus delivery. Delivery depends on the country and is never more than $20. Payment is manual: Orange Money +223 90 35 85 45, bank account 4862 0800 2504 6856, or PayPal amirtech754@gmail.com. Pay that total yourself, then upload the receipt on the checkout page.</p>
          <h2 data-i18n="terms_h_delivery">Delivery</h2>
          <p data-i18n="terms_delivery">Delivery charges apply to all orders. Delivery times on the site are estimates, not a guaranteed date. Risk in the parcel passes to you when the carrier marks it delivered to the address you gave.</p>
          <h2 data-i18n="terms_h_use">How to use the products</h2>
          <p data-i18n="terms_use">Read the product page before use. These products are cosmetics, not medicine. Stop using a product if your skin reacts, and contact us. Queeny Lotion is not for pregnant women.</p>
          <h2 data-i18n="terms_h_returns">Returns</h2>
          <p><span data-i18n="terms_returns">Returns and refunds follow the</span> <a href="returns.html" data-i18n="terms_returns_link">returns page</a>. <span data-i18n="terms_returns2">Opened or used products are not taken back, except when the item arrives damaged, wrong or faulty.</span></p>
          <h2 data-i18n="terms_h_site">The website</h2>
          <p data-i18n="terms_site">Photos, text and the Uniko Beauties name on this site belong to us. You may not copy them for your own shop.</p>
          <h2 data-i18n="terms_h_limits">Limits</h2>
          <p data-i18n="terms_limits">We prepare products with care and describe them as accurately as we can. We are not responsible for results that depend on how a product is used, or for delays caused by the carrier. Nothing here removes rights you already have under the law where you live.</p>
        </main>"""),
        "cart.html": ("Cart", """<main class="page-wrap">
          <h1 class="page-title" data-i18n="cart_page">Cart</h1>
          <div id="cart-lines"></div>
          <p id="cart-total" class="cart-total"></p>
          <p class="order-note" data-i18n="cart_pay_note">Delivery is added at checkout from your country, and it is never more than $20. You pay that total yourself, then upload the receipt.</p>
          <a class="cart-checkout" href="checkout.html" data-i18n="cart_place">Place order</a>
        </main>"""),
        "checkout.html": ("Checkout", """<main class="page-wrap">
          <h1 class="page-title" data-i18n="co_h1">Place your order</h1>
          <p class="page-lead" data-i18n="co_lead">This website does not take the payment. You send the total yourself, then upload the receipt.</p>
          <ol class="checkout-steps">
            <li data-i18n="co_s1">Choose the delivery country. The total appears below.</li>
            <li data-i18n="co_s2">Pay that exact total by Orange Money, bank transfer, or PayPal.</li>
            <li data-i18n="co_s3">Photograph the receipt and upload it here.</li>
            <li data-i18n="co_s4">Press send. We check the receipt, then prepare the parcel.</li>
          </ol>
          <div id="checkout-summary" class="order-note checkout-totals"></div>
          <form id="checkout-form" class="checkout-grid">
            <label><span data-i18n="co_country">Delivery country</span>
              <select id="delivery-country" name="country" required>
                <option value="" selected disabled data-i18n="co_select">Select your country</option>
                <option value="Mali" data-i18n="co_ml">Mali — $8</option>
                <option value="Burkina Faso" data-i18n="co_bf">Burkina Faso — $12</option>
                <option value="Senegal" data-i18n="co_sn">Senegal — $12</option>
                <option value="Côte d'Ivoire" data-i18n="co_ci">Côte d'Ivoire — $12</option>
                <option value="Guinea" data-i18n="co_gn">Guinea — $12</option>
                <option value="Niger" data-i18n="co_ne">Niger — $12</option>
                <option value="Benin" data-i18n="co_bj">Benin — $12</option>
                <option value="Togo" data-i18n="co_tg">Togo — $12</option>
                <option value="Mauritania" data-i18n="co_mr">Mauritania — $12</option>
                <option value="Morocco" data-i18n="co_ma">Morocco — $14</option>
                <option value="France" data-i18n="co_fr">France — $16</option>
                <option value="Belgium" data-i18n="co_be">Belgium — $16</option>
                <option value="Spain" data-i18n="co_es">Spain — $16</option>
                <option value="Germany" data-i18n="co_de">Germany — $16</option>
                <option value="Italy" data-i18n="co_it">Italy — $16</option>
                <option value="Netherlands" data-i18n="co_nl">Netherlands — $16</option>
                <option value="United Kingdom" data-i18n="co_gb">United Kingdom — $16</option>
                <option value="United States" data-i18n="co_us">United States — $20</option>
                <option value="Canada" data-i18n="co_ca">Canada — $20</option>
                <option value="United Arab Emirates" data-i18n="co_ae">United Arab Emirates — $20</option>
                <option value="Saudi Arabia" data-i18n="co_sa">Saudi Arabia — $20</option>
                <option value="Other" data-i18n="co_other">Other countries — $20</option>
              </select>
            </label>
            <label><span data-i18n="co_name">Full name</span><input name="name" required autocomplete="name"></label>
            <label><span data-i18n="fld_email">Email</span><input name="email" type="email" required autocomplete="email"></label>
            <label><span data-i18n="fld_phone">Phone</span><input name="phone" type="tel" required autocomplete="tel"></label>
            <label><span data-i18n="co_address">Address</span><textarea name="address" rows="3" required autocomplete="street-address"></textarea></label>
            <label><span data-i18n="co_city">City</span><input name="city" required autocomplete="address-level2"></label>
            <fieldset class="pay-accounts">
              <legend data-i18n="co_where">Where to send the payment</legend>
              <label class="pay-account"><input type="radio" name="payment" value="Orange Money" required checked><strong>Orange Money</strong><span>+223 90 35 85 45</span></label>
              <label class="pay-account"><input type="radio" name="payment" value="Bank account"><strong data-i18n="co_bank">Bank account</strong><span>4862 0800 2504 6856</span></label>
              <label class="pay-account"><input type="radio" name="payment" value="PayPal"><strong>PayPal</strong><span>amirtech754@gmail.com</span></label>
            </fieldset>
            <label><span data-i18n="co_notes">Notes</span><textarea name="notes" rows="3"></textarea></label>
            <label><span data-i18n="co_receipt">Payment receipt</span>
              <input name="slip" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.gif,.heic,.pdf" required>
              <span class="field-hint" data-i18n="co_receipt_hint">JPG, PNG, WebP, GIF or PDF under 8 MB. The photo is sent to our email.</span>
            </label>
            <button type="submit" data-i18n="co_send">Send order and receipt</button>
          </form>
          <p id="checkout-status" class="form-status" hidden></p>
        </main>"""),
        "thank-you.html": ("Thank you", """<main class="page-wrap">
          <h1 class="page-title" data-i18n="ty_h1">Order sent</h1>
          <div id="thank-you-copy" class="order-note"><p data-i18n="ty_fallback">Thank you. If this page was opened directly, go back to the shop and place the order from checkout.</p></div>
          <h2 class="page-title" style="font-size:28px;margin-top:28px" data-i18n="ty_slip_h">Send payment slip</h2>
          <p class="page-lead" data-i18n="ty_slip_lead">After you pay, send a photo of the receipt so we can see the order is paid.</p>
          <form id="slip-form" class="checkout-grid">
            <label><span data-i18n="ty_order">Order number</span><input id="slip-order" name="order_number" required></label>
            <label><span data-i18n="ty_email">Your email</span><input id="slip-email" name="email" type="email" required></label>
            <label><span data-i18n="ty_slip">Payment slip</span><input name="slip" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.gif,.heic,.pdf" required></label>
            <button type="submit" data-i18n="ty_send">Send payment slip</button>
          </form>
          <p id="slip-status" class="form-status" hidden></p>
          <p><a href="index.html" data-i18n="ty_home">Back home</a></p>
        </main>"""),
    }
    for name, (title, body) in pages.items():
        (SITE / name).write_text(
            shell(f"{title} · Uniko Beauties", body, "", f"Uniko Beauties — {title}"),
            encoding="utf-8",
        )

    (SITE / "products").mkdir(exist_ok=True)
    aloe_raw = PRODUCT_LIQUID.split('<div class="uniko-pdp-keys"', 1)[1]
    aloe_raw = '<div class="uniko-pdp-keys"' + aloe_raw.split('<div class="uniko-pdp-sticky"', 1)[0]
    for p in PRODUCTS:
        img = "../" + p["image"]
        if p["section"]:
            section = (ROOT / p["section"]).read_text(encoding="utf-8")
        else:
            section = aloe_raw
        section = clean_section(section, p["title"], img)
        section = section.replace('src="images/', 'src="../images/')
        section = section.replace("src='images/", "src='../images/")
        body = f"""<main class="uniko-pdp" id="product" data-uniko-pdp data-product-handle="{p["handle"]}">
          <div class="uniko-pdp-wrap">
            <div class="uniko-pdp-gallery-col">
              <div class="uniko-pdp-main">
                <img class="uniko-pdp-main-img" src="{img}" alt="{p["title"]}" width="800" height="800" decoding="async" fetchpriority="high">
              </div>
            </div>
            {product_info(p, "../")}
          </div>
          {section}
        </main>"""
        (SITE / "products" / f'{p["handle"]}.html').write_text(
            shell(f'{p["title"]} · Uniko Beauties', body, "../", p["desc_en"]),
            encoding="utf-8",
        )
    print("wrote", SITE)


if __name__ == "__main__":
    main()
