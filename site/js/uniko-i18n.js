(function () {
  const STORAGE_KEY = "uniko-lang";

  const T = {
    en: {
      promo_gift: "Buy any 2 products, get 1 YIRI Soap free",
      promo: "Buy any 2 products, get 1 YIRI Soap free",
      promo_aria: "Buy any 2 products, get 1 YIRI Soap free",
      rewards: "Rewards",
      nav_shop: "Shop",
      nav_skincare: "Hair",
      nav_makeup: "Face",
      nav_beard: "Beard",
      nav_clearance: "Body",
      nav_about: "About",
      nav_returns: "Returns",
      nav_shipping: "Shipping",
      nav_contact: "Contact",
      nav_terms: "Terms",
      category_title: "Shop Natural products",
      cat_face: "Face",
      cat_eyes: "Eyes",
      cat_lips: "Lips",
      cat_skin: "Skin",
      cat_skincare: "Skincare",
      cat_makeup: "Makeup",
      cat_body: "Body",
      cat_hair: "Hair",
      cat_new: "New",
      cat_bestsellers: "Bestsellers",
      shop_now: "Shop now",
      pdp_back: "Back to shop",
      pdp_subtitle: "Shampoo for locks",
      pdp_desc_en:
        "A gentle aloe vera shampoo for body and hair (500 ml). Cleanses while helping maintain moisture and comfort for all skin and hair types. Free from sulfates, silicones and parabens.",
      pdp_desc_fr:
        "Shampoing doux à l'aloe vera pour le corps et les cheveux (500 ml). Nettoie tout en préservant l'hydratation — pour tous types de peau et de cheveux. Sans sulfates, silicones ni parabènes.",
      pdp_badge_en: "✅ WITHOUT SULFATES · SILICONES · PARABENS",
      pdp_badge_fr: "✅ SANS SULFATES · SILICONES · PARABENS",
      pdp_size: "Size: 500 ml",
      pdp_price_note: "Also: 4000 Fcfa / 9,50 € / 9.99 $ (USD) / 90 Dh (Morocco)",
      pdp_atc: "Add to cart",
      pdp_soldout: "Sold out",
      pdp_acc_certs: "Certifications",
      pdp_acc_how: "How to use",
      pdp_acc_ing: "Ingredients",
      pdp_keys_title: "Key Ingredients",
      pdp_key1_title: "Aloe Vera",
      pdp_key1_desc:
        "Helps cleanse gently while supporting moisture and comfort for skin and hair.",
      pdp_key2_title: "Basil",
      pdp_key2_desc:
        "A fresh botanical note in our natural scented water, for a clean, uplifting wash.",
      pdp_key3_title: "Vegetable oils",
      pdp_key3_desc:
        "Plant-derived oils help leave hair feeling soft and cared for after every rinse.",
      pdp_faq_title: "Frequently asked questions",
      pdp_faq_q1: "Can I use this on hair and body?",
      pdp_faq_a1:
        "Yes. This 500 ml formula is designed for both hair and body in one gentle wash.",
      pdp_faq_q2: "Is it sulfate, silicone and paraben free?",
      pdp_faq_a2:
        "Yes. It is made without sulfates, silicones or parabens for a cleaner everyday routine.",
      pdp_faq_q3: "How often should I shampoo?",
      pdp_faq_a3:
        "Use 1 to 2 washes per session, from scalp to tips, then rinse. Repeat only if needed.",
      pdp_faq_q4: "Is it suitable for sensitive skin?",
      pdp_faq_a4:
        "The aloe-led formula is crafted to cleanse gently while helping maintain comfort for different skin types.",
      pdp_compare_title: "How we compare",
      pdp_cmp_feature: "Feature",
      pdp_cmp_conv: "Conventional shampoo",
      pdp_cmp_other: 'Typical "natural" claim',
      pdp_cmp_row1: "Sulfate free",
      pdp_cmp_row2: "Silicone free",
      pdp_cmp_row3: "Paraben free",
      pdp_cmp_row4: "Hair + body (500 ml)",
      pdp_cmp_row5: "Certified organic ingredients",
      pdp_cmp_row6: "Vegan & cruelty-free",
      pdp_cmp_sometimes: "Sometimes",
      pdp_cmp_varies: "Varies",
      pdp_reviews_title: "Customer reviews",
      pdp_reviews_meta: "5.0 · 42 reviews",
      pdp_rev1_title: "Gentle on my curls",
      pdp_rev1_body:
        "Cleans without stripping. My scalp feels calm and my locks stay soft after every wash.",
      pdp_rev2_title: "One bottle for shower",
      pdp_rev2_body:
        "Love using the same aloe shampoo on hair and body — simple and smells fresh, not heavy.",
      pdp_rev3_title: "No harsh foam",
      pdp_rev3_body:
        "Sulfate-free lather is light but my hair feels clean. Great for my sensitive skin too.",
      pdp_spray_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_spray_who: "For who: Women, Girls",
      pdp_spray_desc_en:
        "An overnight scalp spray with water, cinnamon and clove. Before bed, apply to clean hair focusing on the scalp — do not rinse.",
      pdp_spray_desc_fr:
        "Spray de nuit pour le cuir chevelu à base d'eau, cannelle et clou de girofle. Avant le coucher, appliquez sur cheveux propres en ciblant le cuir chevelu — ne pas rincer.",
      pdp_spray_how_en:
        "Before going to bed, apply the spray to clean hair, focusing on the scalp. Do not rinse.",
      pdp_spray_how_fr:
        "Avant le coucher, vaporisez sur cheveux propres en insistant sur le cuir chevelu. Ne pas rincer.",
      pdp_spray_ing_en: "Water, cinnamon, clove.",
      pdp_spray_ing_fr: "Eau, cannelle, clou de girofle.",
      pdp_spray_key1_title: "Water",
      pdp_spray_key1_desc:
        "A light, clean base that helps deliver the botanical blend across the scalp.",
      pdp_spray_key2_title: "Cinnamon",
      pdp_spray_key2_desc: "A warming botanical note in our nighttime hair care ritual.",
      pdp_spray_key3_title: "Clove",
      pdp_spray_key3_desc:
        "Completes the aromatic blend for an indulgent evening scalp routine.",
      pdp_spray_faq_q1: "Do I rinse after applying?",
      pdp_spray_faq_a1:
        "No. This is a leave-on bedtime spray — apply and let it work overnight without rinsing.",
      pdp_spray_faq_q2: "When should I use it?",
      pdp_spray_faq_a2: "Use before going to bed on clean, dry or towel-dried hair.",
      pdp_spray_faq_q3: "Who is this spray for?",
      pdp_spray_faq_a3:
        "Designed for women and girls as part of the UniKo Beauties Hair Care Range.",
      pdp_spray_faq_q4: "Where should I spray?",
      pdp_spray_faq_a4: "Focus on the scalp, then lightly mist through lengths if desired.",
      pdp_spray_cmp_col2: "Regular hairspray",
      pdp_spray_cmp_col3: "Typical scalp oil",
      pdp_spray_cmp_row1: "Overnight leave-on",
      pdp_spray_cmp_row2: "Scalp-focused mist",
      pdp_spray_cmp_row3: "No rinse needed",
      pdp_spray_cmp_row4: "Cinnamon & clove blend",
      pdp_spray_cmp_row5: "For women & girls",
      pdp_spray_reviews_meta: "5.0 · 18 reviews",
      pdp_spray_rev1_title: "Easy bedtime routine",
      pdp_spray_rev1_body:
        "I spray on my scalp before bed — no rinse, no fuss. Wakes up feeling fresh.",
      pdp_spray_rev2_title: "Lovely scent",
      pdp_spray_rev2_body:
        "Cinnamon and clove smell warm but not overpowering. Perfect for my daughter too.",
      pdp_spray_rev3_title: "Scalp feels cared for",
      pdp_spray_rev3_body:
        "Light mist on the scalp is exactly what I wanted — part of my evening unwind.",
      pdp_milk_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_milk_who: "For who: Men, Women, Kids — the whole family",
      pdp_milk_desc_en:
        "This 3-in-1 hair milk with a creamy texture helps hydrate and nourish your hair daily while supporting a beautiful look. Rich in fiber-loving care for naturally defined curls, in shaa Allah.",
      pdp_milk_desc_fr:
        "Ce lait capillaire 3-en-1 à texture crémeuse hydrate et nourrit au quotidien tout en préservant une belle tenue. Soin riche pour des boucles naturellement définies, in shaa Allah.",
      pdp_milk_how_en: "Apply every morning. Also use as a mask, a leave-in, or a detangler.",
      pdp_milk_how_fr: "Appliquer chaque matin. Utilisable aussi en masque, sans rinçage ou démêlant.",
      pdp_milk_ing_en:
        "Aloe vera, vitamin E, natural exotic scent, pure sesame butter or shea butter, basil.",
      pdp_milk_ing_fr:
        "Aloe vera, vitamine E, senteur exotique naturelle, beurre de sésame pur ou beurre de karité, basilique.",
      pdp_milk_key1_title: "Aloe vera",
      pdp_milk_key1_desc:
        "Helps comfort the scalp and support daily moisture in your hair care routine.",
      pdp_milk_key2_title: "Vitamin E",
      pdp_milk_key2_desc: "Antioxidant care that supports nourished-looking hair fiber.",
      pdp_milk_key3_title: "Shea & sesame butter",
      pdp_milk_key3_desc:
        "Rich plant butters for creamy texture, hydration and soft, manageable hair.",
      pdp_milk_faq_q1: "How do I use Hair Milk Goldy Treasure?",
      pdp_milk_faq_a1:
        "Apply every morning. You can also use it as a mask, leave-in, or detangler.",
      pdp_milk_faq_q2: "Is it a 3-in-1 product?",
      pdp_milk_faq_a2:
        "Yes — one creamy milk for daily care, masking, leave-in conditioning and detangling.",
      pdp_milk_faq_q3: "Who can use it?",
      pdp_milk_faq_a3: "Made for men, women and kids — the whole family.",
      pdp_milk_faq_q4: "Will it help define curls?",
      pdp_milk_faq_a4:
        "Its nourishing formula is crafted to help support naturally defined curls with regular use.",
      pdp_milk_cmp_col2: "Regular leave-in",
      pdp_milk_cmp_col3: "Conventional hair milk",
      pdp_milk_cmp_row1: "3-in-1 (mask / leave-in / detangler)",
      pdp_milk_cmp_row2: "Daily morning care",
      pdp_milk_cmp_row3: "Curl-defining support",
      pdp_milk_cmp_row4: "Whole-family use",
      pdp_milk_cmp_row5: "Aloe + vitamin E blend",
      pdp_milk_reviews_meta: "5.0 · 24 reviews",
      pdp_milk_rev1_title: "Curls look defined",
      pdp_milk_rev1_body: "Morning routine is simple — my curls feel nourished and soft all day.",
      pdp_milk_rev2_title: "Great for the kids",
      pdp_milk_rev2_body: "We use it as a detangler before school — whole family shares one bottle.",
      pdp_milk_rev3_title: "Creamy 3-in-1",
      pdp_milk_rev3_body:
        "Love that one product works as leave-in, mask and detangler. Texture is rich but not heavy.",
      pdp_mask_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_mask_who: "For who: Women, Girls",
      pdp_mask_desc_en:
        "A nourishing 2-in-1 hair mask to support growth and strength. Apply as a treatment or leave-in for softer, cared-for hair with regular use.",
      pdp_mask_desc_fr:
        "Masque capillaire 2-en-1 nourrissant pour la pousse et la force des cheveux. S'utilise en soin ou sans rinçage pour des cheveux plus doux au quotidien.",
      pdp_mask_how_en:
        "Apply the treatment and leave it on for at least 1 hour, or even overnight, before rinsing. Then wash your hair with shampoo, or you can use it as a leave-in.",
      pdp_mask_how_fr:
        "Appliquez le soin et laissez poser au moins 1 heure, ou toute la nuit, avant de rincer. Lavez ensuite au shampoing, ou utilisez-le en leave-in.",
      pdp_mask_ing_en:
        "Aloe vera, pure shea butter, hibiscus, vitamin E, basil, peppermint essential oil.",
      pdp_mask_ing_fr:
        "Aloe vera, beurre de karité pur, hibiscus, vitamine E, basilique, huile essentielle de menthe poivrée.",
      pdp_mask_key1_title: "Aloe vera",
      pdp_mask_key1_desc:
        "Helps soothe the scalp while supporting comfort during your mask ritual.",
      pdp_mask_key2_title: "Shea butter & hibiscus",
      pdp_mask_key2_desc: "Rich butters and botanical flower care for nourished-looking hair fiber.",
      pdp_mask_key3_title: "Vitamin E & peppermint",
      pdp_mask_key3_desc: "Vitamin E with invigorating peppermint essential oil for a fresh finish.",
      pdp_mask_faq_q1: "How long should I leave the mask on?",
      pdp_mask_faq_a1:
        "At least 1 hour, or overnight for deeper care — then rinse and shampoo as usual.",
      pdp_mask_faq_q2: "Can I use it as a leave-in?",
      pdp_mask_faq_a2: "Yes. After treatment you can also use a small amount as a leave-in on damp hair.",
      pdp_mask_faq_q3: "Who is it for?",
      pdp_mask_faq_a3: "Formulated for women and girls.",
      pdp_mask_faq_q4: "What does 2-in-1 mean?",
      pdp_mask_faq_a4: "One jar works as an intensive mask treatment and as a leave-in conditioner.",
      pdp_mask_cmp_col2: "Regular hair mask",
      pdp_mask_cmp_col3: "Drugstore conditioner",
      pdp_mask_cmp_row1: "2-in-1 mask & leave-in",
      pdp_mask_cmp_row2: "Overnight treatment",
      pdp_mask_cmp_row3: "Growth & strength support",
      pdp_mask_cmp_row4: "Shea & hibiscus blend",
      pdp_mask_cmp_row5: "For women & girls",
      pdp_mask_reviews_meta: "5.0 · 19 reviews",
      pdp_mask_rev1_title: "Overnight game changer",
      pdp_mask_rev1_body:
        "I leave it on overnight once a week — hair feels stronger and smoother after wash day.",
      pdp_mask_rev2_title: "Fresh peppermint touch",
      pdp_mask_rev2_body:
        "Love the cooling feel when rinsing. Also works great as a little leave-in on ends.",
      pdp_mask_rev3_title: "2-in-1 convenience",
      pdp_mask_rev3_body: "One jar for deep mask and light leave-in — perfect for my daughter and me.",
      pdp_det_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_det_who: "For who: Men, Women, Kids — the whole family",
      pdp_det_desc_en:
        "A family detangling cream that helps slip through knots while nourishing the scalp. Apply a small amount through sectioned hair for softer, easier styling.",
      pdp_det_desc_fr:
        "Crème démêlante pour toute la famille : elle facilite le démêlage tout en nourrissant le cuir chevelu. Appliquez une petite quantité sur cheveux sectionnés pour un coiffage plus doux.",
      pdp_det_how_en:
        "Section your hair and apply a small amount throughout, focusing on the scalp.",
      pdp_det_how_fr:
        "Séparez vos cheveux en sections et appliquez une petite quantité sur l'ensemble, en insistant sur le cuir chevelu.",
      pdp_det_ing_en:
        "Aloe vera, vitamin E, pure shea butter, basil, peppermint essential oil.",
      pdp_det_ing_fr:
        "Aloe vera, vitamine E, beurre de karité pur, basilique, huile essentielle de menthe poivrée.",
      pdp_det_key1_title: "Aloe vera",
      pdp_det_key1_desc:
        "Helps soothe the scalp while you work the cream through each section.",
      pdp_det_key2_title: "Shea butter & vitamin E",
      pdp_det_key2_desc: "Nourishing butter and vitamin E for slip and softness while detangling.",
      pdp_det_key3_title: "Basil & peppermint",
      pdp_det_key3_desc: "Botanical basil with peppermint essential oil for a fresh, clean finish.",
      pdp_det_faq_q1: "How do I apply it?",
      pdp_det_faq_a1:
        "Section your hair and apply a small amount throughout, focusing on the scalp.",
      pdp_det_faq_q2: "Can the whole family use it?",
      pdp_det_faq_a2: "Yes. It is formulated for men, women and kids — the whole family.",
      pdp_det_faq_q3: "Should I rinse it out?",
      pdp_det_faq_a3: "Use as a leave-in detangler on damp or dry hair. A small amount is enough.",
      pdp_det_faq_q4: "Where should I focus?",
      pdp_det_faq_a4: "Work through each section and focus on the scalp, then comb gently through lengths.",
      pdp_det_cmp_col2: "Regular detangler",
      pdp_det_cmp_col3: "Drugstore cream",
      pdp_det_cmp_row1: "Whole-family use",
      pdp_det_cmp_row2: "Scalp-focused application",
      pdp_det_cmp_row3: "Aloe, shea & vitamin E",
      pdp_det_cmp_row4: "Basil & peppermint oils",
      pdp_det_cmp_row5: "Men, women & kids",
      pdp_det_reviews_meta: "5.0 · 21 reviews",
      pdp_det_rev1_title: "School-morning saver",
      pdp_det_rev1_body:
        "A little on the scalp and through the lengths — knots come out without the fight. Kids actually sit still now.",
      pdp_det_rev2_title: "One jar for everyone",
      pdp_det_rev2_body:
        "My husband, me and the kids all use the same cream. Light peppermint feel, not greasy.",
      pdp_det_rev3_title: "Scalp feels cared for",
      pdp_det_rev3_body: "Sectioning and focusing on the scalp as directed made a real difference. Hair is easier to comb after.",
      pdp_queeny_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_queeny_who: "For who: Women (not for pregnant women)",
      pdp_queeny_desc_en:
        "An overnight hair lotion from roots to ends. Queeny lotion also helps exfoliate the scalp and fight dandruff with regular evening use.",
      pdp_queeny_desc_fr:
        "Lotion capillaire de nuit, des racines aux pointes. Queeny lotion aide aussi à exfolier le cuir chevelu et à lutter contre les pellicules lors d'une utilisation du soir régulière.",
      pdp_queeny_how_en:
        "Before going to bed, apply the Queeny lotion from the roots to the ends. The lotion also exfoliates the scalp and fights dandruff.",
      pdp_queeny_how_fr:
        "Avant de vous coucher, appliquez la Queeny lotion des racines aux pointes. La lotion exfolie aussi le cuir chevelu et aide à lutter contre les pellicules.",
      pdp_queeny_ing_en:
        "Aloe vera, vitamin E, tea tree / peppermint essential oil.",
      pdp_queeny_ing_fr:
        "Aloe vera, vitamine E, huile essentielle de tea tree / menthe poivrée.",
      pdp_queeny_key1_title: "Aloe vera",
      pdp_queeny_key1_desc:
        "Helps comfort the scalp overnight as you apply from roots to ends.",
      pdp_queeny_key2_title: "Vitamin E",
      pdp_queeny_key2_desc: "A nourishing antioxidant oil for lengths while you sleep.",
      pdp_queeny_key3_title: "Tea tree & peppermint",
      pdp_queeny_key3_desc: "Essential oils that support a fresher-feeling scalp and dandruff-care ritual.",
      pdp_queeny_faq_q1: "When should I apply it?",
      pdp_queeny_faq_a1: "Before going to bed, apply from the roots to the ends.",
      pdp_queeny_faq_q2: "Does it help with dandruff?",
      pdp_queeny_faq_a2:
        "The lotion also exfoliates the scalp and fights dandruff as part of your evening routine.",
      pdp_queeny_faq_q3: "Who is it for?",
      pdp_queeny_faq_a3: "Formulated for women. Not for pregnant women.",
      pdp_queeny_faq_q4: "Should I rinse before bed?",
      pdp_queeny_faq_a4:
        "Leave it on overnight after applying from roots to ends, then wash as usual in the morning if you prefer.",
      pdp_queeny_cmp_col2: "Regular hair oil",
      pdp_queeny_cmp_col3: "Drugstore anti-dandruff",
      pdp_queeny_cmp_row1: "Overnight roots-to-ends",
      pdp_queeny_cmp_row2: "Scalp exfoliation",
      pdp_queeny_cmp_row3: "Helps fight dandruff",
      pdp_queeny_cmp_row4: "Tea tree & peppermint",
      pdp_queeny_cmp_row5: "For women (not pregnant)",
      pdp_queeny_reviews_meta: "5.0 · 18 reviews",
      pdp_queeny_rev1_title: "Night routine that works",
      pdp_queeny_rev1_body:
        "I apply from roots to ends before bed — scalp feels cleaner in the morning and flakes are calmer.",
      pdp_queeny_rev2_title: "Fresh tea tree feel",
      pdp_queeny_rev2_body:
        "Love the peppermint and tea tree. It feels like it actually works on the scalp, not just the lengths.",
      pdp_queeny_rev3_title: "Dandruff calmer",
      pdp_queeny_rev3_body:
        "Using it at night a few times a week made my scalp much more comfortable. Clear who it is for on the page too.",
      pdp_yiri_eyebrow: "UniKo Beauties | Face Care Range",
      pdp_yiri_who: "For who: Men, Women, Kids — the whole family",
      pdp_yiri_desc_en:
        "A botanical face soap with aloe vera, basil and vegetable oils. Apply to the face, leave on for a few minutes, then rinse — and reapply at night before sleeping for best results.",
      pdp_yiri_desc_fr:
        "Savon botanique pour le visage à l'aloe vera, au basilic et aux huiles végétales. Appliquez sur le visage, laissez poser quelques minutes, puis rincez — et réappliquez le soir avant de dormir pour de meilleurs résultats.",
      pdp_yiri_how_en:
        "Apply the soap to the face and leave it on for a few minutes before rinsing. (Reapply at night before sleeping for best results.)",
      pdp_yiri_how_fr:
        "Appliquez le savon sur le visage et laissez poser quelques minutes avant de rincer. (Réappliquez le soir avant de dormir pour de meilleurs résultats.)",
      pdp_yiri_ing_en: "Aloe vera, basil, vegetable oils, sodium hydroxide, water.",
      pdp_yiri_ing_fr: "Aloe vera, basilique, huiles végétales, hydroxyde de sodium, eau.",
      pdp_yiri_key1_title: "Aloe vera",
      pdp_yiri_key1_desc: "A gentle botanical for the face while the soap sits on for a few minutes before rinsing.",
      pdp_yiri_key2_title: "Basil",
      pdp_yiri_key2_desc: "A fresh botanical note in the formula, alongside aloe vera and vegetable oils.",
      pdp_yiri_key3_title: "Vegetable oils",
      pdp_yiri_key3_desc: "Plant oils that support a comfortable feel after you rinse the face soap.",
      pdp_yiri_faq_q1: "How do I use YIRI Soap?",
      pdp_yiri_faq_a1: "Apply the soap to the face and leave it on for a few minutes before rinsing.",
      pdp_yiri_faq_q2: "Should I use it at night?",
      pdp_yiri_faq_a2: "Yes. Reapply at night before sleeping for best results.",
      pdp_yiri_faq_q3: "Can the whole family use it?",
      pdp_yiri_faq_a3: "Yes. It is for men, women and kids — the whole family.",
      pdp_yiri_faq_q4: "What is in YIRI Soap?",
      pdp_yiri_faq_a4: "Aloe vera, basil, vegetable oils, sodium hydroxide and water.",
      pdp_yiri_cmp_col2: "Regular bar soap",
      pdp_yiri_cmp_col3: "Drugstore face wash",
      pdp_yiri_cmp_row1: "Aloe, basil & vegetable oils",
      pdp_yiri_cmp_row2: "Leave on a few minutes",
      pdp_yiri_cmp_row3: "Whole-family use",
      pdp_yiri_cmp_row4: "Night reapply before sleep",
      pdp_yiri_cmp_row5: "Men, women & kids",
      pdp_yiri_reviews_meta: "5.0 · 16 reviews",
      pdp_yiri_rev1_title: "Leave-on face ritual",
      pdp_yiri_rev1_body:
        "I leave it on a few minutes then rinse. Skin feels clean, and the night reapply is now part of my routine.",
      pdp_yiri_rev2_title: "Aloe and basil",
      pdp_yiri_rev2_body:
        "Simple ingredients and a clear face method. The whole family can use the same soap.",
      pdp_yiri_rev3_title: "Gentle for the family",
      pdp_yiri_rev3_body:
        "Men, women and kids in our house all use YIRI on the face. Easy to follow at night too.",
      pdp_facial_eyebrow: "UniKo Beauties | Face Care Range",
      pdp_facial_who: "For who: Women, Girls",
      pdp_facial_desc_en:
        "A face spray with aloe vera and vitamin E. Shake well and apply after cleansing with YIRI soap, morning and evening, without adding any other products.",
      pdp_facial_desc_fr:
        "Brume visage à l'aloe vera et à la vitamine E. Bien agiter et appliquer après le nettoyage au savon YIRI, matin et soir, sans ajouter d'autres produits.",
      pdp_facial_how_en:
        "Shake well and gently apply the spray after thoroughly cleansing your face with the Yiri soap. It is recommended to use it in the morning and evening without adding any other products.",
      pdp_facial_how_fr:
        "Bien agiter et appliquer délicatement le spray après avoir soigneusement nettoyé le visage avec le savon Yiri. Il est recommandé de l'utiliser le matin et le soir, sans ajouter d'autres produits.",
      pdp_facial_ing_en: "Aloe vera, vitamin E.",
      pdp_facial_ing_fr: "Aloe vera, vitamine E.",
      pdp_facial_key1_title: "Aloe vera",
      pdp_facial_key1_desc: "A gentle botanical mist for the face after cleansing with YIRI soap.",
      pdp_facial_key2_title: "Vitamin E",
      pdp_facial_key2_desc: "An antioxidant care note to finish the morning and evening face ritual.",
      pdp_facial_key3_title: "After YIRI soap",
      pdp_facial_key3_desc: "Apply only after a thorough cleanse with YIRI soap — no other products added.",
      pdp_facial_faq_q1: "How do I use Facial Spray?",
      pdp_facial_faq_a1: "Shake well and gently apply after thoroughly cleansing your face with YIRI soap.",
      pdp_facial_faq_q2: "When should I use it?",
      pdp_facial_faq_a2: "Use it in the morning and evening, without adding any other products.",
      pdp_facial_faq_q3: "Who is it for?",
      pdp_facial_faq_a3: "Formulated for women and girls.",
      pdp_facial_faq_q4: "What is in Facial Spray?",
      pdp_facial_faq_a4: "Aloe vera and vitamin E.",
      pdp_facial_cmp_col2: "Regular face mist",
      pdp_facial_cmp_col3: "Drugstore toner",
      pdp_facial_cmp_row1: "Aloe vera & vitamin E",
      pdp_facial_cmp_row2: "After YIRI soap",
      pdp_facial_cmp_row3: "Morning & evening",
      pdp_facial_cmp_row4: "No other products added",
      pdp_facial_cmp_row5: "For women & girls",
      pdp_facial_reviews_meta: "5.0 · 14 reviews",
      pdp_facial_rev1_title: "After YIRI, then spray",
      pdp_facial_rev1_body:
        "I cleanse with YIRI soap then mist this on. Morning and evening is simple — I don’t layer anything else.",
      pdp_facial_rev2_title: "Gentle aloe mist",
      pdp_facial_rev2_body:
        "Shake, spray, done. Vitamin E and aloe feel light on the face after a thorough cleanse.",
      pdp_facial_rev3_title: "My morning and night",
      pdp_facial_rev3_body:
        "Clear who it is for — women and girls. I use it twice a day and skip extra products like they say.",
      pdp_rajel_eyebrow: "UniKo Beauties | Beard Care Range",
      pdp_rajel_who: "For who: Men, Boys",
      pdp_rajel_desc_en:
        "A beard spray with aloe vera, peppermint essential oil and vitamin E. Shake well and apply delicately all over the beard — especially in the morning.",
      pdp_rajel_desc_fr:
        "Spray barbe à l'aloe vera, à l'huile essentielle de menthe poivrée et à la vitamine E. Bien agiter et appliquer délicatement sur toute la barbe — surtout le matin.",
      pdp_rajel_how_en:
        "Shake well and delicately apply all over your beard. It is recommended to use it especially in the morning.",
      pdp_rajel_how_fr:
        "Bien agiter et appliquer délicatement sur toute la barbe. Il est recommandé de l'utiliser surtout le matin.",
      pdp_rajel_ing_en: "Aloe vera, peppermint essential oil, vitamin E.",
      pdp_rajel_ing_fr: "Aloe vera, huile essentielle de menthe poivrée, vitamine E.",
      pdp_rajel_key1_title: "Aloe vera",
      pdp_rajel_key1_desc: "A gentle botanical for the beard when you mist Rajel all over in the morning.",
      pdp_rajel_key2_title: "Peppermint essential oil",
      pdp_rajel_key2_desc: "A fresh essential-oil note for a clean, awake feel on the beard.",
      pdp_rajel_key3_title: "Vitamin E",
      pdp_rajel_key3_desc: "An antioxidant care note to finish the morning beard ritual.",
      pdp_rajel_faq_q1: "How do I use Rajel Beard Spray?",
      pdp_rajel_faq_a1: "Shake well and delicately apply all over your beard.",
      pdp_rajel_faq_q2: "When should I use it?",
      pdp_rajel_faq_a2: "It is recommended to use it especially in the morning.",
      pdp_rajel_faq_q3: "Who is it for?",
      pdp_rajel_faq_a3: "Formulated for men and boys.",
      pdp_rajel_faq_q4: "What is in Rajel Spray?",
      pdp_rajel_faq_a4: "Aloe vera, peppermint essential oil and vitamin E.",
      pdp_rajel_cmp_col2: "Regular beard oil",
      pdp_rajel_cmp_col3: "Drugstore beard balm",
      pdp_rajel_cmp_row1: "Aloe, peppermint & vitamin E",
      pdp_rajel_cmp_row2: "All-over beard mist",
      pdp_rajel_cmp_row3: "Morning ritual",
      pdp_rajel_cmp_row4: "Peppermint essential oil",
      pdp_rajel_cmp_row5: "For men & boys",
      pdp_rajel_reviews_meta: "5.0 · 12 reviews",
      pdp_rajel_rev1_title: "Morning beard mist",
      pdp_rajel_rev1_body:
        "Shake and spray all over. Peppermint feels fresh and it takes a minute before I leave the house.",
      pdp_rajel_rev2_title: "Light, not greasy",
      pdp_rajel_rev2_body:
        "Aloe and vitamin E, no heavy oil. I apply it delicately and the beard stays soft.",
      pdp_rajel_rev3_title: "Clear who it’s for",
      pdp_rajel_rev3_body:
        "Men and boys — that’s us. Morning spray is now part of the routine.",
      pdp_balm_eyebrow: "UniKo Beauties | Body Care Range",
      pdp_balm_who: "For who: Men, Women, Kids — the whole family",
      pdp_balm_desc_en:
        "A moisturizing balm with aloe vera, vitamin E and cocoa butter or sesame butter. Apply all over the body for deep hydration that enhances the skin, bi idnillah.",
      pdp_balm_desc_fr:
        "Baume hydratant à l'aloe vera, à la vitamine E et au beurre de cacao ou de sésame. Appliquez sur tout le corps pour une hydratation profonde qui sublime la peau, bi idnillah.",
      pdp_balm_how_en:
        "Apply the balm all over the body. This balm provides deep hydration and enhances the skin, bi idnillah.",
      pdp_balm_how_fr:
        "Appliquez le baume sur tout le corps. Ce baume offre une hydratation profonde et sublime la peau, bi idnillah.",
      pdp_balm_ing_en: "Aloe vera, vitamin E, cocoa butter or sesame butter.",
      pdp_balm_ing_fr: "Aloe vera, vitamine E, beurre de cacao ou beurre de sésame.",
      pdp_balm_key1_title: "Aloe vera",
      pdp_balm_key1_desc: "A gentle botanical in the balm as you apply it all over the body.",
      pdp_balm_key2_title: "Vitamin E",
      pdp_balm_key2_desc: "An antioxidant care note that supports the deep-hydration ritual.",
      pdp_balm_key3_title: "Cocoa or sesame butter",
      pdp_balm_key3_desc: "A rich butter — cocoa or sesame — for comfort after you spread the balm on the body.",
      pdp_balm_faq_q1: "How do I use Moisturizing Balm?",
      pdp_balm_faq_a1: "Apply the balm all over the body.",
      pdp_balm_faq_q2: "What does it do?",
      pdp_balm_faq_a2: "This balm provides deep hydration and enhances the skin, bi idnillah.",
      pdp_balm_faq_q3: "Can the whole family use it?",
      pdp_balm_faq_a3: "Yes. It is for men, women and kids — the whole family.",
      pdp_balm_faq_q4: "What is in the balm?",
      pdp_balm_faq_a4: "Aloe vera, vitamin E, and cocoa butter or sesame butter.",
      pdp_balm_cmp_col2: "Regular body cream",
      pdp_balm_cmp_col3: "Drugstore lotion",
      pdp_balm_cmp_row1: "Aloe, vitamin E & butter",
      pdp_balm_cmp_row2: "All-over body apply",
      pdp_balm_cmp_row3: "Deep hydration",
      pdp_balm_cmp_row4: "Cocoa or sesame butter",
      pdp_balm_cmp_row5: "Whole family",
      pdp_balm_reviews_meta: "5.0 · 15 reviews",
      pdp_balm_rev1_title: "Deep hydration",
      pdp_balm_rev1_body:
        "I spread it all over after the shower. Skin feels cared for — the whole family uses the same jar.",
      pdp_balm_rev2_title: "Rich butter feel",
      pdp_balm_rev2_body:
        "Aloe, vitamin E and cocoa butter — it soaks in and the skin looks softer, bi idnillah.",
      pdp_balm_rev3_title: "One balm for everyone",
      pdp_balm_rev3_body:
        "Men, women and kids in our house. Simple: apply all over the body after bathing.",
      pdp_how_en:
        "Shake well and apply the shampoo 1 to 2 times on the entire hair, from the scalp to the tips, then rinse. Repeat if necessary.",
      pdp_how_fr:
        "Secouer et appliquez 1 à 2 fois le shampoing sur l'ensemble des cheveux en partant du cuir chevelu aux pointes puis rincer. Renouveler le procédé si nécessaire.",
      pdp_ing_label_en: "Ingredients:",
      pdp_ing_label_fr: "Ingrédients :",
      pdp_ing_en:
        "Aloe vera, basil, vegetable oils, natural scented water, sodium hydroxide, water.",
      pdp_ing_fr:
        "Aloe vera, basilique, huiles végétales, eau de senteur naturel, hydroxyde de sodium, eau.",
      trust_title: "Natural Organic beauty",
      impact_eyebrow: "Nature’s beauty, naturally yours",
      impact_title: "Botanical care for hair, face, beard and body",
      impact_text:
        "Uniko Beauties is built around aloe vera and plant butters. From YIRI Soap and Facial Spray to Rajel Beard Spray, Hair Milk, Queeny Lotion and Moisturizing Balm — everyday rituals with certified organic botanicals, bi idnillah.",
      learn_more: "Learn more",
      home_cmp_title: "Uniko Beauties vs. other brands",
      home_cmp_feature: "Feature",
      home_cmp_other: "Typical",
      home_cmp_r1: "Aloe vera in the formulas",
      home_cmp_r2: "Hair, face, beard & body range",
      home_cmp_r3: "Whole-family options",
      home_cmp_r4: "Sulfate, silicone & paraben free",
      home_cmp_r5: "Animal test-free & vegan badges",
      home_cmp_r6: "Clear who each product is for",
      home_faq_eyebrow: "Got questions?",
      home_faq_title: "Frequently asked questions",
      home_faq_q1: "What makes Uniko Beauties different?",
      home_faq_a1:
        "We are a botanical hair, face, beard and body brand led by aloe vera — not a makeup brand. Formulas are sulfate, silicone and paraben free, with animal test-free and vegan badges on the certifications row.",
      home_faq_q2: "Who can use Uniko products?",
      home_faq_a2:
        "Always check the product page. YIRI Soap, Hair Milk, Detangling Cream and Moisturizing Balm are for men, women and kids. Facial Spray, Mask Pouss+ and Xtremely Pretty Spray are for women and girls. Rajel Beard Spray is for men and boys. Queeny Lotion is for women and not for pregnant women.",
      home_faq_q3: "What makes your ingredients special?",
      home_faq_a3:
        "Aloe vera runs through the line, with vitamin E, shea or sesame butter, cocoa butter, basil, hibiscus, peppermint, tea tree, cinnamon and clove — chosen for cleanse, hydrate and overnight hair rituals.",
      home_faq_q4: "How do I use the face ritual?",
      home_faq_a4:
        "Cleanse with YIRI Soap: leave it on the face a few minutes, then rinse (reapply at night). Then shake Facial Spray and apply after YIRI, morning and evening, without adding other products. Facial Spray is for women and girls.",
      home_faq_q5: "How should I use hair and beard products?",
      home_faq_a5:
        "Aloe shampoo is for hair and body. Xtremely Pretty Spray and Queeny Lotion are overnight hair rituals. Rajel Beard Spray: shake and apply all over the beard, especially in the morning. Moisturizing Balm goes all over the body for deep hydration, bi idnillah.",
      home_faq_q6: "What are the delivery charges?",
      home_faq_a6: "Delivery charges apply to all orders and are shown at checkout before you pay.",
      reviews_title: "Customer reviews",
      reviews_meta: "5.0 · range reviews",
      reviews_meta_aria: "Average rating 5 stars from Uniko product reviews",
      verified_buyer: "Verified buyer",
      verified_review: "Verified review",
      read_more: "Read more",
      review_customer: "Customer",
      r1_title: "Soap and spray",
      r1_body: "They are amazing, Allahumma baarik! The soap works really well on my skin. I even feel like it is helping to fade my dark spots, alhamdulillah.",
      r1_product: "Uniko Beauties \u2014 YIRI Soap & Facial Spray",
      r2_title: "One of the best soaps",
      r2_body: "I prefer bar soaps to shower gels. I discovered your organic soap through my wife. It cleanses well and removes all the dirt. It has a lovely scent, doesn't dry out my skin, and it's one of the best natural soaps I've tried.",
      r2_product: "Uniko Beauties \u2014 YIRI Soap",
      r3_title: "Soap, shampoo and milk",
      r3_body: "Assalamu alaykum! The facial soap is absolutely amazing. It's the only one I use now. The aloe vera shampoo is excellent too, and the hair milk made my hair so soft from the very first use.",
      r3_product: "Uniko Beauties \u2014 YIRI Soap, Aloe shampoo & Hair Milk",
      r4_title: "Goldy hair milk",
      r4_body: "Your Goldy hair milk is simply unmatched! My curls are well-defined, well-moisturised, and my hair is growing!",
      r4_product: "Uniko Beauties \u2014 Hair Milk Goldy Treasure",
      footer_tagline: "100% Natural Beauty | Hair, face, beard and body",
      footer_shop: "Shop",
      footer_customer: "Customer care",
      footer_contact: "Contact",
      footer_about: "About",
      footer_returns: "Returns & refunds",
      returns_title: "Returns & refunds",
      returns_intro: "If an Uniko Beauties order is not right, you can ask for a return within the time below. Write to us before you send anything back.",
      returns_h_window: "Time limit",
      returns_window: "You have 14 days from the day the order arrives to request a return.",
      returns_h_eligible: "What we accept",
      returns_eligible: "The product must be unused and unopened, in its original packaging, with the seal intact. Include your order number.",
      returns_h_not: "What we cannot take back",
      returns_not: "Opened or used hair, face, beard and body products cannot be returned, for hygiene. A product damaged by use after opening is not refunded.",
      returns_h_damaged: "Damaged or wrong item",
      returns_damaged: "If the parcel arrives damaged or leaking, or the product is not what you ordered, contact us within 2 days with your order number and photos. We replace the item or refund it, and we cover the return.",
      returns_h_how: "How to ask for a return",
      returns_how: "Send your order number by email or WhatsApp. We confirm whether the return is accepted and tell you the next step. Do not post the parcel until we confirm.",
      returns_h_refund: "Refunds",
      returns_refund: "After we receive and check the return, the refund goes back to the original payment method within 14 days. Delivery fees you paid are refunded only when the mistake is ours. Return postage is yours to pay, unless the item is damaged, wrong or faulty.",
      terms_title: "Terms of service",
      terms_updated: "Last updated 25 November 2026.",
      terms_intro: "These terms cover shopping on the Uniko Beauties website. By placing an order, you agree to them.",
      terms_h_store: "The store",
      terms_store: "Uniko Beauties sells botanical hair, face, beard and body products. Questions go to the email or WhatsApp below.",
      terms_h_orders: "Orders",
      terms_orders: "An order is confirmed when you receive the order email. We may cancel an order if a product is out of stock, the payment does not go through, or the details look incorrect. If we cancel, you are not charged, or any payment already taken is refunded.",
      terms_h_prices: "Prices and payment",
      terms_prices: "The price on the product page is the price before checkout. The amount at checkout is the amount you pay, including any delivery fee shown there. We can change prices later, but a confirmed order keeps the price you paid. Payment is taken through the checkout on this website.",
      terms_h_delivery: "Delivery",
      terms_delivery: "Delivery charges apply to all orders and are shown at checkout before you pay. Delivery times on the site are estimates, not a guaranteed date. Risk in the parcel passes to you when the carrier marks it delivered to the address you gave.",
      terms_h_use: "How to use the products",
      terms_use: "Read the product page before use. These products are cosmetics, not medicine. Stop using a product if your skin reacts, and contact us. Queeny Lotion is not for pregnant women. Other products note who they are for on their page.",
      terms_h_returns: "Returns",
      terms_returns: "Returns and refunds follow the returns page. Opened or used products are not taken back, except when the item arrives damaged, wrong or faulty.",
      terms_h_account: "Your account",
      terms_account: "If you create an account, keep your login private. You are responsible for orders placed from your account.",
      terms_h_site: "The website",
      terms_site: "Photos, text and the Uniko Beauties name on this site belong to us. You may not copy them for your own shop. We may update the site, a product, or these terms. The version on this page is the current one.",
      terms_h_liability: "Limits",
      terms_liability: "We prepare products with care and describe them as accurately as we can. We are not responsible for results that depend on how a product is used, or for delays caused by the carrier. Nothing here removes rights you already have under the law where you live.",
      contact_title: "Contact",
      contact_intro: "Write to us about an order, a product or a return. We reply by email.",
      contact_name: "Name",
      contact_email: "Email",
      contact_phone: "Phone",
      contact_message: "Message",
      contact_send: "Send",
      contact_success: "Thank you. Your message has been sent.",
      contact_error: "Please check the form and try again.",
      shipping_title: "Shipping",
      shipping_intro: "We send Uniko Beauties orders to the address you enter at checkout.",
      shipping_h_charges: "Delivery charges",
      shipping_charges: "Delivery charges apply to all orders. The fee is calculated based on your order and destination and shown at checkout before you pay.",
      shipping_h_time: "Delivery time",
      shipping_time: "We prepare the order after payment is confirmed. The time shown at checkout is an estimate, not a guaranteed day. The carrier may take longer on weekends and public holidays.",
      shipping_h_track: "Tracking",
      shipping_track: "When the carrier gives a tracking number, it is sent to the email on the order.",
      shipping_h_address: "Address",
      shipping_address: "Check the name, phone and address before you pay. If a parcel comes back because the address was wrong, a new delivery fee can apply.",
      shipping_h_problem: "Damaged or missing",
      shipping_problem: "If the parcel arrives damaged, leaking, or with the wrong product, contact us within 2 days with your order number and photos. We replace it or refund it.",
      footer_shipping: "Shipping",
      footer_privacy: "Privacy",
      footer_terms: "Terms of service",
      footer_rewards_terms: "Rewards terms",
      footer_contact_us: "Contact us",
      footer_stockist: "Find a stockist",
      footer_wholesale: "Wholesale enquiries",
      footer_media: "Media enquiries",
      footer_affiliate: "Become an affiliate",
      footer_newsletter: "Newsletter signup",
      footer_story: "Our story",
      footer_sustain: "Our sustainability promise",
      footer_certs: "Our certifications",
      footer_testimonials: "Customer testimonials",
      footer_glossary: "Ingredient glossary",
      footer_awards: "Awards",
      copyright: "\u00a9 2026 Uniko Beauties. All rights reserved.",
      menu_open: "Open menu",
      menu_close: "Close menu",
      hero_alt:
        "Uniko Beauties \u2014 take care of yourself naturally",
      drawer_note: "Hair, face, beard and body",
      search_label: "Search",
      search_placeholder: "Search Uniko Beauties",
      search_submit: "Search",
      search_none: "No products found.",
      search_results: "results",
      cart_title: "Your cart",
      cart_empty: "Your cart is empty.",
      cart_subtotal: "Subtotal",
      currency_label: "Pay in",
      manual_pay_note:
        "Pay the checkout total yourself. Delivery depends on the country and is usually up to $20. Then upload your receipt.",
      cart_pay_note:
        "Delivery is added at checkout from your country, and it is usually up to $20. You pay that total yourself, then upload the receipt.",
      cart_checkout: "Checkout",
      cart_view: "View cart",
      cart_update: "Update cart",
      cart_continue: "Continue shopping",
      cart_remove: "Remove",
      pdp_qty: "Qty",
      collection_title: "Shop",
      collection_count: "products",
      collection_empty: "No products yet.",
      orbit_line1: "Botanical beauty.",
      orbit_line2: "We've been getting around",
      shop_h1: "Shop natural products",
      search_h1: "Search",
      page_search_ph: "Search products",
      page_search_label: "Search products",
      about_h1: "About Uniko Beauties",
      about_p1: "Uniko Beauties is botanical hair, face, beard and body care built around aloe vera and plant butters. The range includes YIRI Soap, Facial Spray, Rajel Beard Spray, Hair Milk Goldy Treasure, Queeny Lotion, Mask Pouss+ 2 in 1, Detangling cream, Xtremely Pretty Spray, Aloe vera shampoo and Moisturizing Balm.",
      about_p2: "Formulas are made without sulfates, silicones and parabens. Always read the product page: some rituals are for the whole family, some are for women and girls, Rajel Beard Spray is for men and boys, and Queeny Lotion is not for pregnant women.",
      about_q: "Questions:",
      about_or: "or",
      about_alt1: "Botanical leaves and aloe",
      about_alt2: "Aloe vera plant",
      about_alt3: "Fresh aloe leaves",
      fld_name: "Name",
      fld_email: "Email",
      fld_phone: "Phone",
      fld_message: "Message",
      contact_send: "Send",
      ship_h1: "Shipping",
      ship_intro: "We send Uniko Beauties orders to the address you enter at checkout.",
      ship_h_charges: "Delivery charges",
      ship_charges: "Delivery is shown at checkout and depends on the country. It is usually up to $20. Mali is $8, nearby West Africa is $12, Morocco is $14, Europe and the United Kingdom are $16, and other countries are $20. It's an estimation as it could be less or more $ depending on the country/city. The checkout total is the amount to pay.",
      ship_h_time: "Delivery time",
      ship_time: "We prepare the order after payment is confirmed. The time we send is an estimate, not a guaranteed day. The carrier may take longer on weekends and public holidays.",
      ship_h_track: "Tracking",
      ship_track: "When the carrier gives a tracking number, it is sent to the email on the order.",
      ship_h_address: "Address",
      ship_address: "Check the name, phone and address before you place the order. If a parcel comes back because the address was wrong, a new delivery fee can apply.",
      ship_h_damage: "Damaged or missing",
      ship_damage: "If the parcel arrives damaged, leaking, or with the wrong product, contact us within 2 days with your order number and photos. We replace it or refund it.",
      ship_returns_link: "Returns & refunds",
      ret_h1: "Returns & refunds",
      ret_intro: "If an Uniko Beauties order is not right, you can ask for a return within the time below. Write to us before you send anything back.",
      ret_h_time: "Time limit",
      ret_time: "You have 14 days from the day the order arrives to request a return.",
      ret_h_accept: "What we accept",
      ret_accept: "The product must be unused and unopened, in its original packaging, with the seal intact. Include your order number.",
      ret_h_no: "What we cannot take back",
      ret_no: "Opened or used hair, face, beard and body products cannot be returned, for hygiene. A product damaged by use after opening is not refunded.",
      ret_h_damage: "Damaged or wrong item",
      ret_damage: "If the parcel arrives damaged or leaking, or the product is not what you ordered, contact us within 2 days with your order number and photos. We replace the item or refund it, and we cover the return.",
      ret_h_how: "How to ask for a return",
      ret_how: "Send your order number by email or WhatsApp. We confirm whether the return is accepted and tell you the next step. Do not post the parcel until we confirm.",
      ret_h_refund: "Refunds",
      ret_refund: "After we receive and check the return, the refund goes back to the original payment method within 14 days. Delivery fees you paid are refunded only when the mistake is ours. Return postage is yours to pay, unless the item is damaged, wrong or faulty.",
      terms_h1: "Terms of service",
      terms_updated: "Last updated 25 November 2026.",
      terms_intro: "These terms cover shopping on the Uniko Beauties website. By placing an order, you agree to them.",
      terms_h_store: "The store",
      terms_store: "Uniko Beauties sells botanical hair, face, beard and body products. Questions go to",
      terms_h_orders: "Orders",
      terms_orders: "An order is confirmed when you receive the order email. We may cancel an order if a product is out of stock, the payment does not go through, or the details look incorrect. If we cancel, you are not charged, or any payment already taken is refunded.",
      terms_h_pay: "Prices and payment",
      terms_pay: "The checkout total is the product price plus delivery. Delivery depends on the country and is usually up to $20. Payment is manual: Orange Money +223 90 35 85 45, bank account 4862 0800 2504 6856, or PayPal amirtech754@gmail.com. Pay that total yourself, then upload the receipt on the checkout page.",
      terms_h_delivery: "Delivery",
      terms_delivery: "Delivery charges apply to all orders. Delivery times on the site are estimates, not a guaranteed date. Risk in the parcel passes to you when the carrier marks it delivered to the address you gave.",
      terms_h_use: "How to use the products",
      terms_use: "Read the product page before use. These products are cosmetics, not medicine. Stop using a product if your skin reacts, and contact us. Queeny Lotion is not for pregnant women.",
      terms_h_returns: "Returns",
      terms_returns: "Returns and refunds follow the",
      terms_returns_link: "returns page",
      terms_returns2: "Opened or used products are not taken back, except when the item arrives damaged, wrong or faulty.",
      terms_h_site: "The website",
      terms_site: "Photos, text and the Uniko Beauties name on this site belong to us. You may not copy them for your own shop.",
      terms_h_limits: "Limits",
      terms_limits: "We prepare products with care and describe them as accurately as we can. We are not responsible for results that depend on how a product is used, or for delays caused by the carrier. Nothing here removes rights you already have under the law where you live.",
      cart_page: "Cart",
      cart_place: "Place order",
      co_h1: "Place your order",
      co_lead: "This website does not take the payment. You send the total yourself, then upload the receipt.",
      co_s1: "Choose the delivery country. The total appears below.",
      co_s2: "Pay that exact total by Orange Money, bank transfer, or PayPal.",
      co_s3: "Photograph the receipt and upload it here.",
      co_s4: "Press send. We check the receipt, then prepare the parcel.",
      co_country: "Delivery country",
      co_select: "Select your country",
      co_ml: "Mali — $8",
      co_bf: "Burkina Faso — $12",
      co_sn: "Senegal — $12",
      co_ci: "Côte d'Ivoire — $12",
      co_gn: "Guinea — $12",
      co_ne: "Niger — $12",
      co_bj: "Benin — $12",
      co_tg: "Togo — $12",
      co_mr: "Mauritania — $12",
      co_ma: "Morocco — $14",
      co_fr: "France — $16",
      co_be: "Belgium — $16",
      co_es: "Spain — $16",
      co_de: "Germany — $16",
      co_it: "Italy — $16",
      co_nl: "Netherlands — $16",
      co_gb: "United Kingdom — $16",
      co_us: "United States — $20",
      co_ca: "Canada — $20",
      co_ae: "United Arab Emirates — $20",
      co_sa: "Saudi Arabia — $20",
      co_other: "Other countries — $20",
      co_name: "Full name",
      co_address: "Address",
      co_city: "City",
      co_where: "Where to send the payment",
      co_bank: "Bank account",
      co_notes: "Notes",
      co_receipt: "Payment receipt",
      co_receipt_hint: "JPG, PNG, WebP, GIF or PDF under 8 MB. The photo is sent to our email.",
      co_send: "Send order and receipt",
      ty_h1: "Order sent",
      ty_fallback: "Thank you. If this page was opened directly, go back to the shop and place the order from checkout.",
      ty_slip_h: "Send payment slip",
      ty_slip_lead: "After you pay, send a photo of the receipt so we can see the order is paid.",
      ty_order: "Order number",
      ty_email: "Your email",
      ty_slip: "Payment slip",
      ty_send: "Send payment slip",
      ty_home: "Back home",
      who_all: "For all skin and hair types",
      aloe_for: "Shampoo for natural hair and locks",
      who_women: "For who: Women, Girls",
      who_family: "For who: Men, Women, Kids — the whole family",
      who_pregnant: "For who: Women (not for pregnant women)",
      who_men: "For who: Men, Boys",
      pdp_certs_body: "Animal test-free and vegan formulas. Sulfate, silicone and paraben free botanical care.",
      var_lock: "Shampo For Lock",
      var_natural: "Shampo For Natural",
    },
    fr: {
      promo_gift: "2 produits achet\u00e9s = 1 savon YIRI offert",
      promo: "2 produits achet\u00e9s = 1 savon YIRI offert",
      promo_aria: "2 produits achet\u00e9s = 1 savon YIRI offert",
      rewards: "R\u00e9compenses",
      nav_shop: "Boutique",
      nav_skincare: "Cheveux",
      nav_makeup: "Visage",
      nav_beard: "Barbe",
      nav_clearance: "Corps",
      nav_about: "\u00c0 propos",
      nav_returns: "Retours",
      nav_shipping: "Livraison",
      nav_contact: "Contact",
      nav_terms: "Conditions",
      category_title: "Produits naturels",
      cat_face: "Visage",
      cat_eyes: "Yeux",
      cat_lips: "L\u00e8vres",
      cat_skin: "Peau",
      cat_skincare: "Soins",
      cat_makeup: "Maquillage",
      cat_body: "Corps",
      cat_hair: "Cheveux",
      cat_new: "Nouveaut\u00e9s",
      cat_bestsellers: "Meilleures ventes",
      shop_now: "Acheter",
      pdp_back: "Retour à la boutique",
      pdp_subtitle: "Shampoing pour locks",
      pdp_desc_en:
        "A gentle aloe vera shampoo for body and hair (500 ml). Cleanses while helping maintain moisture and comfort for all skin and hair types. Free from sulfates, silicones and parabens.",
      pdp_desc_fr:
        "Shampoing doux à l'aloe vera pour le corps et les cheveux (500 ml). Nettoie tout en préservant l'hydratation — pour tous types de peau et de cheveux. Sans sulfates, silicones ni parabènes.",
      pdp_badge_en: "✅ WITHOUT SULFATES · SILICONES · PARABENS",
      pdp_badge_fr: "✅ SANS SULFATES · SILICONES · PARABENS",
      pdp_size: "Format : 500 ml",
      pdp_price_note: "Également : 4000 Fcfa / 9,50 € / 9,99 $ (USD) / 90 Dh (Maroc)",
      pdp_atc: "Ajouter au panier",
      pdp_soldout: "Rupture de stock",
      pdp_acc_certs: "Certifications",
      pdp_acc_how: "Mode d'emploi",
      pdp_acc_ing: "Ingrédients",
      pdp_keys_title: "Ingrédients clés",
      pdp_key1_title: "Aloe vera",
      pdp_key1_desc:
        "Nettoie en douceur tout en préservant l'hydratation et le confort de la peau et des cheveux.",
      pdp_key2_title: "Basilique",
      pdp_key2_desc:
        "Note botanique fraîche dans notre eau de senteur naturelle, pour un lavage pur et vivifiant.",
      pdp_key3_title: "Huiles végétales",
      pdp_key3_desc:
        "Des huiles d'origine végétale pour des cheveux doux et soignés après chaque rinçage.",
      pdp_faq_title: "Questions fréquentes",
      pdp_faq_q1: "Puis-je l'utiliser sur les cheveux et le corps ?",
      pdp_faq_a1:
        "Oui. Ce format 500 ml convient aux cheveux et au corps dans un seul lavage doux.",
      pdp_faq_q2: "Sans sulfates, silicones et parabènes ?",
      pdp_faq_a2:
        "Oui. Formulé sans sulfates, silicones ni parabènes pour une routine plus saine.",
      pdp_faq_q3: "À quelle fréquence shampouiner ?",
      pdp_faq_a3:
        "1 à 2 applications par lavage, du cuir chevelu aux pointes, puis rincer. Renouveler si besoin.",
      pdp_faq_q4: "Convient-il aux peaux sensibles ?",
      pdp_faq_a4:
        "La formule à l'aloe nettoie en douceur tout en préservant le confort de différents types de peau.",
      pdp_compare_title: "Notre comparaison",
      pdp_cmp_feature: "Critère",
      pdp_cmp_conv: "Shampoing classique",
      pdp_cmp_other: "« Naturel » courant",
      pdp_cmp_row1: "Sans sulfates",
      pdp_cmp_row2: "Sans silicones",
      pdp_cmp_row3: "Sans parabènes",
      pdp_cmp_row4: "Cheveux + corps (500 ml)",
      pdp_cmp_row5: "Ingrédients certifiés bio",
      pdp_cmp_row6: "Vegan & sans cruauté",
      pdp_cmp_sometimes: "Parfois",
      pdp_cmp_varies: "Variable",
      pdp_reviews_title: "Avis clients",
      pdp_reviews_meta: "5,0 · 42 avis",
      pdp_rev1_title: "Doux pour mes locks",
      pdp_rev1_body:
        "Nettoie sans agresser. Mon cuir chevelu est apaisé et mes locks restent souples.",
      pdp_rev2_title: "Un flacon pour la douche",
      pdp_rev2_body:
        "J'adore le même shampoing aloe pour cheveux et corps — simple et frais, sans être lourd.",
      pdp_rev3_title: "Pas de mousse agressive",
      pdp_rev3_body:
        "La mousse sans sulfate est légère mais les cheveux sont propres. Idéal pour ma peau sensible.",
      pdp_spray_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_spray_who: "Pour qui : femmes, filles",
      pdp_spray_desc_en:
        "An overnight scalp spray with water, cinnamon and clove. Before bed, apply to clean hair focusing on the scalp — do not rinse.",
      pdp_spray_desc_fr:
        "Spray de nuit pour le cuir chevelu à base d'eau, cannelle et clou de girofle. Avant le coucher, appliquez sur cheveux propres en ciblant le cuir chevelu — ne pas rincer.",
      pdp_spray_how_en:
        "Before going to bed, apply the spray to clean hair, focusing on the scalp. Do not rinse.",
      pdp_spray_how_fr:
        "Avant le coucher, vaporisez sur cheveux propres en insistant sur le cuir chevelu. Ne pas rincer.",
      pdp_spray_ing_en: "Water, cinnamon, clove.",
      pdp_spray_ing_fr: "Eau, cannelle, clou de girofle.",
      pdp_spray_key1_title: "Eau",
      pdp_spray_key1_desc:
        "Une base légère et pure pour diffuser le mélange botanique sur le cuir chevelu.",
      pdp_spray_key2_title: "Cannelle",
      pdp_spray_key2_desc: "Une note botanique réconfortante pour le rituel capillaire du soir.",
      pdp_spray_key3_title: "Clou de girofle",
      pdp_spray_key3_desc: "Complète le bouquet aromatique pour un soin du cuir chevelu indulgent.",
      pdp_spray_faq_q1: "Dois-je rincer après application ?",
      pdp_spray_faq_a1:
        "Non. Spray sans rinçage à laisser agir toute la nuit après application.",
      pdp_spray_faq_q2: "Quand l'utiliser ?",
      pdp_spray_faq_a2: "Avant le coucher, sur cheveux propres, secs ou essorés.",
      pdp_spray_faq_q3: "Pour qui est ce spray ?",
      pdp_spray_faq_a3:
        "Conçu pour les femmes et les filles — gamme Hair Care UniKo Beauties.",
      pdp_spray_faq_q4: "Où vaporiser ?",
      pdp_spray_faq_a4: "Sur le cuir chevelu en priorité, puis légèrement sur les longueurs si besoin.",
      pdp_spray_cmp_col2: "Laque classique",
      pdp_spray_cmp_col3: "Huile cuir chevelu",
      pdp_spray_cmp_row1: "À laisser toute la nuit",
      pdp_spray_cmp_row2: "Brume ciblée cuir chevelu",
      pdp_spray_cmp_row3: "Sans rinçage",
      pdp_spray_cmp_row4: "Mélange cannelle & clou de girofle",
      pdp_spray_cmp_row5: "Pour femmes & filles",
      pdp_spray_reviews_meta: "5,0 · 18 avis",
      pdp_spray_rev1_title: "Routine du soir simple",
      pdp_spray_rev1_body:
        "Je vaporise sur le cuir chevelu avant de dormir — pas de rinçage. Au réveil, sensation fraîche.",
      pdp_spray_rev2_title: "Parfum agréable",
      pdp_spray_rev2_body:
        "Cannelle et clou de girofle, chauds mais pas trop. Ma fille adore aussi.",
      pdp_spray_rev3_title: "Cuir chevelu apaisé",
      pdp_spray_rev3_body:
        "Une brume légère exactement ce qu'il me fallait pour mon rituel du soir.",
      pdp_milk_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_milk_who: "Pour qui : hommes, femmes, enfants — toute la famille",
      pdp_milk_desc_en:
        "This 3-in-1 hair milk with a creamy texture helps hydrate and nourish your hair daily while supporting a beautiful look. Rich in fiber-loving care for naturally defined curls, in shaa Allah.",
      pdp_milk_desc_fr:
        "Ce lait capillaire 3-en-1 à texture crémeuse hydrate et nourrit au quotidien tout en préservant une belle tenue. Soin riche pour des boucles naturellement définies, in shaa Allah.",
      pdp_milk_how_en: "Apply every morning. Also use as a mask, a leave-in, or a detangler.",
      pdp_milk_how_fr: "Appliquer chaque matin. Utilisable aussi en masque, sans rinçage ou démêlant.",
      pdp_milk_ing_en:
        "Aloe vera, vitamin E, natural exotic scent, pure sesame butter or shea butter, basil.",
      pdp_milk_ing_fr:
        "Aloe vera, vitamine E, senteur exotique naturelle, beurre de sésame pur ou beurre de karité, basilique.",
      pdp_milk_key1_title: "Aloe vera",
      pdp_milk_key1_desc:
        "Apaise le cuir chevelu et soutient l'hydratation au quotidien.",
      pdp_milk_key2_title: "Vitamine E",
      pdp_milk_key2_desc: "Soin antioxydant pour une fibre capillaire nourrie.",
      pdp_milk_key3_title: "Beurre de karité & sésame",
      pdp_milk_key3_desc:
        "Beurres végétaux onctueux pour texture crémeuse et cheveux doux.",
      pdp_milk_faq_q1: "Comment utiliser Hair Milk Goldy Treasure ?",
      pdp_milk_faq_a1:
        "Appliquer chaque matin. Utilisable en masque, sans rinçage ou démêlant.",
      pdp_milk_faq_q2: "Est-ce un produit 3-en-1 ?",
      pdp_milk_faq_a2:
        "Oui — un lait crémeux pour soin quotidien, masque, sans rinçage et démêlage.",
      pdp_milk_faq_q3: "Qui peut l'utiliser ?",
      pdp_milk_faq_a3: "Pour hommes, femmes et enfants — toute la famille.",
      pdp_milk_faq_q4: "Aide-t-il à définir les boucles ?",
      pdp_milk_faq_a4:
        "Sa formule nourrissante est pensée pour soutenir des boucles naturellement définies.",
      pdp_milk_cmp_col2: "Sans rinçage classique",
      pdp_milk_cmp_col3: "Lait capillaire classique",
      pdp_milk_cmp_row1: "3-en-1 (masque / leave-in / démêlant)",
      pdp_milk_cmp_row2: "Soin matinal quotidien",
      pdp_milk_cmp_row3: "Soutien définition boucles",
      pdp_milk_cmp_row4: "Toute la famille",
      pdp_milk_cmp_row5: "Aloe + vitamine E",
      pdp_milk_reviews_meta: "5,0 · 24 avis",
      pdp_milk_rev1_title: "Boucles bien définies",
      pdp_milk_rev1_body: "Routine du matin simple — mes boucles restent nourries et douces.",
      pdp_milk_rev2_title: "Parfait pour les enfants",
      pdp_milk_rev2_body: "On l'utilise en démêlant avant l'école — toute la famille partage le flacon.",
      pdp_milk_rev3_title: "3-en-1 onctueux",
      pdp_milk_rev3_body:
        "Un seul produit en leave-in, masque et démêlant. Texture riche mais pas lourde.",
      pdp_mask_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_mask_who: "Pour qui : femmes, filles",
      pdp_mask_desc_en:
        "A nourishing 2-in-1 hair mask to support growth and strength. Apply as a treatment or leave-in for softer, cared-for hair with regular use.",
      pdp_mask_desc_fr:
        "Masque capillaire 2-en-1 nourrissant pour la pousse et la force des cheveux. S'utilise en soin ou sans rinçage pour des cheveux plus doux au quotidien.",
      pdp_mask_how_en:
        "Apply the treatment and leave it on for at least 1 hour, or even overnight, before rinsing. Then wash your hair with shampoo, or you can use it as a leave-in.",
      pdp_mask_how_fr:
        "Appliquez le soin et laissez poser au moins 1 heure, ou toute la nuit, avant de rincer. Lavez ensuite au shampoing, ou utilisez-le en leave-in.",
      pdp_mask_ing_en:
        "Aloe vera, pure shea butter, hibiscus, vitamin E, basil, peppermint essential oil.",
      pdp_mask_ing_fr:
        "Aloe vera, beurre de karité pur, hibiscus, vitamine E, basilique, huile essentielle de menthe poivrée.",
      pdp_mask_key1_title: "Aloe vera",
      pdp_mask_key1_desc:
        "Apaise le cuir chevelu pendant votre rituel masque.",
      pdp_mask_key2_title: "Beurre de karité & hibiscus",
      pdp_mask_key2_desc: "Beurres et fleurs botaniques pour une fibre nourrie.",
      pdp_mask_key3_title: "Vitamine E & menthe",
      pdp_mask_key3_desc: "Vitamine E et menthe poivrée pour une finition fraîche.",
      pdp_mask_faq_q1: "Combien de temps laisser poser ?",
      pdp_mask_faq_a1:
        "Au moins 1 heure, ou toute la nuit — puis rincer et shampouiner.",
      pdp_mask_faq_q2: "En leave-in ?",
      pdp_mask_faq_a2: "Oui, une petite quantité sur cheveux humides après le soin.",
      pdp_mask_faq_q3: "Pour qui ?",
      pdp_mask_faq_a3: "Pour femmes et filles.",
      pdp_mask_faq_q4: "Qu'est-ce que 2-en-1 ?",
      pdp_mask_faq_a4: "Un pot : masque intensif et soin sans rinçage.",
      pdp_mask_cmp_col2: "Masque capillaire classique",
      pdp_mask_cmp_col3: "Après-shampoing courant",
      pdp_mask_cmp_row1: "2-en-1 masque & leave-in",
      pdp_mask_cmp_row2: "Soin de nuit",
      pdp_mask_cmp_row3: "Soutien pousse & force",
      pdp_mask_cmp_row4: "Karité & hibiscus",
      pdp_mask_cmp_row5: "Femmes & filles",
      pdp_mask_reviews_meta: "5,0 · 19 avis",
      pdp_mask_rev1_title: "Nuit magique",
      pdp_mask_rev1_body:
        "Une fois par semaine toute la nuit — cheveux plus forts après le lavage.",
      pdp_mask_rev2_title: "Fraîcheur mentholée",
      pdp_mask_rev2_body: "Sensation rafraîchissante au rinçage. Super en petit leave-in.",
      pdp_mask_rev3_title: "Pratique 2-en-1",
      pdp_mask_rev3_body: "Un pot pour masque et leave-in — pour moi et ma fille.",
      pdp_det_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_det_who: "Pour qui : hommes, femmes, enfants — toute la famille",
      pdp_det_desc_en:
        "A family detangling cream that helps slip through knots while nourishing the scalp. Apply a small amount through sectioned hair for softer, easier styling.",
      pdp_det_desc_fr:
        "Crème démêlante pour toute la famille : elle facilite le démêlage tout en nourrissant le cuir chevelu. Appliquez une petite quantité sur cheveux sectionnés pour un coiffage plus doux.",
      pdp_det_how_en:
        "Section your hair and apply a small amount throughout, focusing on the scalp.",
      pdp_det_how_fr:
        "Séparez vos cheveux en sections et appliquez une petite quantité sur l'ensemble, en insistant sur le cuir chevelu.",
      pdp_det_ing_en:
        "Aloe vera, vitamin E, pure shea butter, basil, peppermint essential oil.",
      pdp_det_ing_fr:
        "Aloe vera, vitamine E, beurre de karité pur, basilique, huile essentielle de menthe poivrée.",
      pdp_det_key1_title: "Aloe vera",
      pdp_det_key1_desc: "Apaise le cuir chevelu pendant que vous travaillez la crème section par section.",
      pdp_det_key2_title: "Beurre de karité & vitamine E",
      pdp_det_key2_desc: "Beurre nourrissant et vitamine E pour le glissant et la douceur au démêlage.",
      pdp_det_key3_title: "Basilique & menthe",
      pdp_det_key3_desc: "Basilique botanique et menthe poivrée pour une finition fraîche.",
      pdp_det_faq_q1: "Comment l'appliquer ?",
      pdp_det_faq_a1:
        "Séparez vos cheveux en sections et appliquez une petite quantité sur l'ensemble, en insistant sur le cuir chevelu.",
      pdp_det_faq_q2: "Toute la famille peut-elle l'utiliser ?",
      pdp_det_faq_a2: "Oui. Pour hommes, femmes et enfants — toute la famille.",
      pdp_det_faq_q3: "Faut-il rincer ?",
      pdp_det_faq_a3: "Utilisez-la en leave-in sur cheveux humides ou secs. Une petite quantité suffit.",
      pdp_det_faq_q4: "Où insister ?",
      pdp_det_faq_a4: "Travaillez chaque section en insistant sur le cuir chevelu, puis peignez les longueurs.",
      pdp_det_cmp_col2: "Démêlant classique",
      pdp_det_cmp_col3: "Crème courante",
      pdp_det_cmp_row1: "Toute la famille",
      pdp_det_cmp_row2: "Application cuir chevelu",
      pdp_det_cmp_row3: "Aloe, karité & vitamine E",
      pdp_det_cmp_row4: "Basilique & menthe",
      pdp_det_cmp_row5: "Hommes, femmes & enfants",
      pdp_det_reviews_meta: "5,0 · 21 avis",
      pdp_det_rev1_title: "Sauveur du matin",
      pdp_det_rev1_body:
        "Un peu sur le cuir chevelu et les longueurs — les nœuds partent sans bataille. Les enfants restent calmes.",
      pdp_det_rev2_title: "Un pot pour tous",
      pdp_det_rev2_body: "Mon mari, moi et les enfants : même crème. Menthe légère, pas gras.",
      pdp_det_rev3_title: "Cuir chevelu choyé",
      pdp_det_rev3_body: "Sectionner et insister sur le cuir chevelu comme indiqué — cheveux plus faciles à peigner.",
      pdp_queeny_eyebrow: "UniKo Beauties | Hair Care Range",
      pdp_queeny_who: "Pour qui : femmes (pas pour les femmes enceintes)",
      pdp_queeny_desc_en:
        "An overnight hair lotion from roots to ends. Queeny lotion also helps exfoliate the scalp and fight dandruff with regular evening use.",
      pdp_queeny_desc_fr:
        "Lotion capillaire de nuit, des racines aux pointes. Queeny lotion aide aussi à exfolier le cuir chevelu et à lutter contre les pellicules lors d'une utilisation du soir régulière.",
      pdp_queeny_how_en:
        "Before going to bed, apply the Queeny lotion from the roots to the ends. The lotion also exfoliates the scalp and fights dandruff.",
      pdp_queeny_how_fr:
        "Avant de vous coucher, appliquez la Queeny lotion des racines aux pointes. La lotion exfolie aussi le cuir chevelu et aide à lutter contre les pellicules.",
      pdp_queeny_ing_en:
        "Aloe vera, vitamin E, tea tree / peppermint essential oil.",
      pdp_queeny_ing_fr:
        "Aloe vera, vitamine E, huile essentielle de tea tree / menthe poivrée.",
      pdp_queeny_key1_title: "Aloe vera",
      pdp_queeny_key1_desc: "Apaise le cuir chevelu la nuit, des racines aux pointes.",
      pdp_queeny_key2_title: "Vitamine E",
      pdp_queeny_key2_desc: "Huile antioxydante nourrissante pour les longueurs pendant le sommeil.",
      pdp_queeny_key3_title: "Tea tree & menthe",
      pdp_queeny_key3_desc: "Huiles essentielles pour un cuir chevelu plus frais et un rituel anti-pellicules.",
      pdp_queeny_faq_q1: "Quand l'appliquer ?",
      pdp_queeny_faq_a1: "Avant de vous coucher, des racines aux pointes.",
      pdp_queeny_faq_q2: "Aide-t-elle contre les pellicules ?",
      pdp_queeny_faq_a2:
        "La lotion exfolie aussi le cuir chevelu et aide à lutter contre les pellicules le soir.",
      pdp_queeny_faq_q3: "Pour qui ?",
      pdp_queeny_faq_a3: "Pour les femmes. Pas pour les femmes enceintes.",
      pdp_queeny_faq_q4: "Faut-il rincer le soir ?",
      pdp_queeny_faq_a4:
        "Laissez poser toute la nuit, puis lavez le matin si vous le souhaitez.",
      pdp_queeny_cmp_col2: "Huile capillaire classique",
      pdp_queeny_cmp_col3: "Anti-pelliculaire courant",
      pdp_queeny_cmp_row1: "Nuit racines-pointes",
      pdp_queeny_cmp_row2: "Exfoliation du cuir chevelu",
      pdp_queeny_cmp_row3: "Aide contre les pellicules",
      pdp_queeny_cmp_row4: "Tea tree & menthe",
      pdp_queeny_cmp_row5: "Femmes (pas enceintes)",
      pdp_queeny_reviews_meta: "5,0 · 18 avis",
      pdp_queeny_rev1_title: "Rituel du soir",
      pdp_queeny_rev1_body:
        "Des racines aux pointes avant de dormir — cuir chevelu plus net le matin, moins de squames.",
      pdp_queeny_rev2_title: "Fraîcheur tea tree",
      pdp_queeny_rev2_body:
        "J'adore la menthe et le tea tree. Ça travaille vraiment le cuir chevelu, pas seulement les longueurs.",
      pdp_queeny_rev3_title: "Pellicules plus calmes",
      pdp_queeny_rev3_body:
        "Quelques soirs par semaine : cuir chevelu plus confortable. La page indique clairement pour qui c'est.",
      pdp_yiri_eyebrow: "UniKo Beauties | Soin du visage",
      pdp_yiri_who: "Pour qui : hommes, femmes, enfants — toute la famille",
      pdp_yiri_desc_en:
        "A botanical face soap with aloe vera, basil and vegetable oils. Apply to the face, leave on for a few minutes, then rinse — and reapply at night before sleeping for best results.",
      pdp_yiri_desc_fr:
        "Savon botanique pour le visage à l'aloe vera, au basilic et aux huiles végétales. Appliquez sur le visage, laissez poser quelques minutes, puis rincez — et réappliquez le soir avant de dormir pour de meilleurs résultats.",
      pdp_yiri_how_en:
        "Apply the soap to the face and leave it on for a few minutes before rinsing. (Reapply at night before sleeping for best results.)",
      pdp_yiri_how_fr:
        "Appliquez le savon sur le visage et laissez poser quelques minutes avant de rincer. (Réappliquez le soir avant de dormir pour de meilleurs résultats.)",
      pdp_yiri_ing_en: "Aloe vera, basil, vegetable oils, sodium hydroxide, water.",
      pdp_yiri_ing_fr: "Aloe vera, basilique, huiles végétales, hydroxyde de sodium, eau.",
      pdp_yiri_key1_title: "Aloe vera",
      pdp_yiri_key1_desc: "Un soin botanique doux pour le visage pendant la pose de quelques minutes avant le rinçage.",
      pdp_yiri_key2_title: "Basilic",
      pdp_yiri_key2_desc: "Une note botanique fraîche, avec l'aloe vera et les huiles végétales.",
      pdp_yiri_key3_title: "Huiles végétales",
      pdp_yiri_key3_desc: "Des huiles végétales pour un confort après le rinçage du savon visage.",
      pdp_yiri_faq_q1: "Comment utiliser le savon YIRI ?",
      pdp_yiri_faq_a1: "Appliquez le savon sur le visage et laissez poser quelques minutes avant de rincer.",
      pdp_yiri_faq_q2: "Faut-il l'utiliser le soir ?",
      pdp_yiri_faq_a2: "Oui. Réappliquez le soir avant de dormir pour de meilleurs résultats.",
      pdp_yiri_faq_q3: "Toute la famille peut-elle l'utiliser ?",
      pdp_yiri_faq_a3: "Oui. Hommes, femmes et enfants — toute la famille.",
      pdp_yiri_faq_q4: "Quels sont les ingrédients ?",
      pdp_yiri_faq_a4: "Aloe vera, basilique, huiles végétales, hydroxyde de sodium et eau.",
      pdp_yiri_cmp_col2: "Savon classique",
      pdp_yiri_cmp_col3: "Nettoyant visage courant",
      pdp_yiri_cmp_row1: "Aloe, basilic & huiles végétales",
      pdp_yiri_cmp_row2: "Pose de quelques minutes",
      pdp_yiri_cmp_row3: "Pour toute la famille",
      pdp_yiri_cmp_row4: "Réapplication le soir",
      pdp_yiri_cmp_row5: "Hommes, femmes & enfants",
      pdp_yiri_reviews_meta: "5,0 · 16 avis",
      pdp_yiri_rev1_title: "Rituel visage en pose",
      pdp_yiri_rev1_body:
        "Je laisse poser quelques minutes puis je rince. La peau est nette, et la réapplication du soir est devenue un rituel.",
      pdp_yiri_rev2_title: "Aloe et basilic",
      pdp_yiri_rev2_body:
        "Ingrédients simples et mode d'emploi clair pour le visage. Toute la famille utilise le même savon.",
      pdp_yiri_rev3_title: "Doux pour la famille",
      pdp_yiri_rev3_body:
        "Hommes, femmes et enfants chez nous utilisent YIRI sur le visage. Facile à suivre le soir aussi.",
      pdp_facial_eyebrow: "UniKo Beauties | Soin du visage",
      pdp_facial_who: "Pour qui : femmes, filles",
      pdp_facial_desc_en:
        "A face spray with aloe vera and vitamin E. Shake well and apply after cleansing with YIRI soap, morning and evening, without adding any other products.",
      pdp_facial_desc_fr:
        "Brume visage à l'aloe vera et à la vitamine E. Bien agiter et appliquer après le nettoyage au savon YIRI, matin et soir, sans ajouter d'autres produits.",
      pdp_facial_how_en:
        "Shake well and gently apply the spray after thoroughly cleansing your face with the Yiri soap. It is recommended to use it in the morning and evening without adding any other products.",
      pdp_facial_how_fr:
        "Bien agiter et appliquer délicatement le spray après avoir soigneusement nettoyé le visage avec le savon Yiri. Il est recommandé de l'utiliser le matin et le soir, sans ajouter d'autres produits.",
      pdp_facial_ing_en: "Aloe vera, vitamin E.",
      pdp_facial_ing_fr: "Aloe vera, vitamine E.",
      pdp_facial_key1_title: "Aloe vera",
      pdp_facial_key1_desc: "Une brume botanique douce pour le visage après le nettoyage au savon YIRI.",
      pdp_facial_key2_title: "Vitamine E",
      pdp_facial_key2_desc: "Une note antioxydante pour terminer le rituel visage du matin et du soir.",
      pdp_facial_key3_title: "Après le savon YIRI",
      pdp_facial_key3_desc: "À appliquer seulement après un nettoyage soigneux au savon YIRI — sans autres produits.",
      pdp_facial_faq_q1: "Comment utiliser Facial Spray ?",
      pdp_facial_faq_a1: "Bien agiter et appliquer délicatement après un nettoyage soigneux au savon YIRI.",
      pdp_facial_faq_q2: "Quand l'utiliser ?",
      pdp_facial_faq_a2: "Le matin et le soir, sans ajouter d'autres produits.",
      pdp_facial_faq_q3: "Pour qui ?",
      pdp_facial_faq_a3: "Formulé pour les femmes et les filles.",
      pdp_facial_faq_q4: "Quels sont les ingrédients ?",
      pdp_facial_faq_a4: "Aloe vera et vitamine E.",
      pdp_facial_cmp_col2: "Brume visage classique",
      pdp_facial_cmp_col3: "Lotion drugstore",
      pdp_facial_cmp_row1: "Aloe vera & vitamine E",
      pdp_facial_cmp_row2: "Après le savon YIRI",
      pdp_facial_cmp_row3: "Matin et soir",
      pdp_facial_cmp_row4: "Sans autres produits",
      pdp_facial_cmp_row5: "Pour femmes & filles",
      pdp_facial_reviews_meta: "5,0 · 14 avis",
      pdp_facial_rev1_title: "YIRI puis le spray",
      pdp_facial_rev1_body:
        "Je nettoie avec le savon YIRI puis je vaporise. Matin et soir, simple — je n'ajoute rien d'autre.",
      pdp_facial_rev2_title: "Brume d'aloe douce",
      pdp_facial_rev2_body:
        "Agiter, vaporiser, c'est tout. Vitamine E et aloe, légers sur le visage après un bon nettoyage.",
      pdp_facial_rev3_title: "Mon matin et mon soir",
      pdp_facial_rev3_body:
        "C'est clair : pour les femmes et les filles. Deux fois par jour, sans produits en plus.",
      pdp_rajel_eyebrow: "UniKo Beauties | Soin de la barbe",
      pdp_rajel_who: "Pour qui : hommes, garçons",
      pdp_rajel_desc_en:
        "A beard spray with aloe vera, peppermint essential oil and vitamin E. Shake well and apply delicately all over the beard — especially in the morning.",
      pdp_rajel_desc_fr:
        "Spray barbe à l'aloe vera, à l'huile essentielle de menthe poivrée et à la vitamine E. Bien agiter et appliquer délicatement sur toute la barbe — surtout le matin.",
      pdp_rajel_how_en:
        "Shake well and delicately apply all over your beard. It is recommended to use it especially in the morning.",
      pdp_rajel_how_fr:
        "Bien agiter et appliquer délicatement sur toute la barbe. Il est recommandé de l'utiliser surtout le matin.",
      pdp_rajel_ing_en: "Aloe vera, peppermint essential oil, vitamin E.",
      pdp_rajel_ing_fr: "Aloe vera, huile essentielle de menthe poivrée, vitamine E.",
      pdp_rajel_key1_title: "Aloe vera",
      pdp_rajel_key1_desc: "Un botanique doux pour la barbe quand vous vaporisez Rajel le matin.",
      pdp_rajel_key2_title: "Huile essentielle de menthe poivrée",
      pdp_rajel_key2_desc: "Une note fraîche pour une barbe nette et réveillée.",
      pdp_rajel_key3_title: "Vitamine E",
      pdp_rajel_key3_desc: "Une note antioxydante pour terminer le rituel barbe du matin.",
      pdp_rajel_faq_q1: "Comment utiliser Rajel Beard Spray ?",
      pdp_rajel_faq_a1: "Bien agiter et appliquer délicatement sur toute la barbe.",
      pdp_rajel_faq_q2: "Quand l'utiliser ?",
      pdp_rajel_faq_a2: "Il est recommandé de l'utiliser surtout le matin.",
      pdp_rajel_faq_q3: "Pour qui ?",
      pdp_rajel_faq_a3: "Formulé pour les hommes et les garçons.",
      pdp_rajel_faq_q4: "Quels sont les ingrédients ?",
      pdp_rajel_faq_a4: "Aloe vera, huile essentielle de menthe poivrée et vitamine E.",
      pdp_rajel_cmp_col2: "Huile à barbe classique",
      pdp_rajel_cmp_col3: "Baume drugstore",
      pdp_rajel_cmp_row1: "Aloe, menthe & vitamine E",
      pdp_rajel_cmp_row2: "Brume sur toute la barbe",
      pdp_rajel_cmp_row3: "Rituel du matin",
      pdp_rajel_cmp_row4: "Huile essentielle de menthe",
      pdp_rajel_cmp_row5: "Pour hommes & garçons",
      pdp_rajel_reviews_meta: "5,0 · 12 avis",
      pdp_rajel_rev1_title: "Brume barbe du matin",
      pdp_rajel_rev1_body:
        "Agiter et vaporiser partout. La menthe est fraîche et ça prend une minute avant de sortir.",
      pdp_rajel_rev2_title: "Léger, pas gras",
      pdp_rajel_rev2_body:
        "Aloe et vitamine E, pas d'huile lourde. J'applique délicatement et la barbe reste douce.",
      pdp_rajel_rev3_title: "Cible claire",
      pdp_rajel_rev3_body:
        "Hommes et garçons — c'est nous. Le spray du matin fait partie du rituel.",
      pdp_balm_eyebrow: "UniKo Beauties | Soin du corps",
      pdp_balm_who: "Pour qui : hommes, femmes, enfants — toute la famille",
      pdp_balm_desc_en:
        "A moisturizing balm with aloe vera, vitamin E and cocoa butter or sesame butter. Apply all over the body for deep hydration that enhances the skin, bi idnillah.",
      pdp_balm_desc_fr:
        "Baume hydratant à l'aloe vera, à la vitamine E et au beurre de cacao ou de sésame. Appliquez sur tout le corps pour une hydratation profonde qui sublime la peau, bi idnillah.",
      pdp_balm_how_en:
        "Apply the balm all over the body. This balm provides deep hydration and enhances the skin, bi idnillah.",
      pdp_balm_how_fr:
        "Appliquez le baume sur tout le corps. Ce baume offre une hydratation profonde et sublime la peau, bi idnillah.",
      pdp_balm_ing_en: "Aloe vera, vitamin E, cocoa butter or sesame butter.",
      pdp_balm_ing_fr: "Aloe vera, vitamine E, beurre de cacao ou beurre de sésame.",
      pdp_balm_key1_title: "Aloe vera",
      pdp_balm_key1_desc: "Un botanique doux dans le baume, à appliquer sur tout le corps.",
      pdp_balm_key2_title: "Vitamine E",
      pdp_balm_key2_desc: "Une note antioxydante pour le rituel d'hydratation profonde.",
      pdp_balm_key3_title: "Beurre de cacao ou de sésame",
      pdp_balm_key3_desc: "Un beurre riche — cacao ou sésame — pour le confort après l'application.",
      pdp_balm_faq_q1: "Comment utiliser Moisturizing Balm ?",
      pdp_balm_faq_a1: "Appliquez le baume sur tout le corps.",
      pdp_balm_faq_q2: "Que fait-il ?",
      pdp_balm_faq_a2: "Ce baume offre une hydratation profonde et sublime la peau, bi idnillah.",
      pdp_balm_faq_q3: "Toute la famille peut-elle l'utiliser ?",
      pdp_balm_faq_a3: "Oui. Hommes, femmes et enfants — toute la famille.",
      pdp_balm_faq_q4: "Quels sont les ingrédients ?",
      pdp_balm_faq_a4: "Aloe vera, vitamine E, et beurre de cacao ou de sésame.",
      pdp_balm_cmp_col2: "Crème corps classique",
      pdp_balm_cmp_col3: "Lait drugstore",
      pdp_balm_cmp_row1: "Aloe, vitamine E & beurre",
      pdp_balm_cmp_row2: "Application sur tout le corps",
      pdp_balm_cmp_row3: "Hydratation profonde",
      pdp_balm_cmp_row4: "Beurre de cacao ou de sésame",
      pdp_balm_cmp_row5: "Toute la famille",
      pdp_balm_reviews_meta: "5,0 · 15 avis",
      pdp_balm_rev1_title: "Hydratation profonde",
      pdp_balm_rev1_body:
        "Je l'étale partout après la douche. La peau est soignée — toute la famille utilise le même pot.",
      pdp_balm_rev2_title: "Beurre riche",
      pdp_balm_rev2_body:
        "Aloe, vitamine E et beurre de cacao — ça pénètre et la peau paraît plus douce, bi idnillah.",
      pdp_balm_rev3_title: "Un baume pour tous",
      pdp_balm_rev3_body:
        "Hommes, femmes et enfants chez nous. Simple : appliquer sur tout le corps après le bain.",
      pdp_how_en:
        "Shake well and apply the shampoo 1 to 2 times on the entire hair, from the scalp to the tips, then rinse. Repeat if necessary.",
      pdp_how_fr:
        "Secouer et appliquez 1 à 2 fois le shampoing sur l'ensemble des cheveux en partant du cuir chevelu aux pointes puis rincer. Renouveler le procédé si nécessaire.",
      pdp_ing_label_en: "Ingredients:",
      pdp_ing_label_fr: "Ingrédients :",
      pdp_ing_en:
        "Aloe vera, basil, vegetable oils, natural scented water, sodium hydroxide, water.",
      pdp_ing_fr:
        "Aloe vera, basilique, huiles végétales, eau de senteur naturel, hydroxyde de sodium, eau.",
      trust_title: "Beauté naturelle et organique",
      impact_eyebrow: "La beauté de la nature, naturellement vôtre",
      impact_title: "Soins botaniques cheveux, visage, barbe et corps",
      impact_text:
        "Uniko Beauties s'appuie sur l'aloe vera et les beurres végétaux. Du savon YIRI et du Facial Spray au Rajel Beard Spray, Hair Milk, Queeny Lotion et Moisturizing Balm — des rituels du quotidien, bi idnillah.",
      learn_more: "En savoir plus",
      home_cmp_title: "Uniko Beauties face aux autres marques",
      home_cmp_feature: "Atout",
      home_cmp_other: "Classique",
      home_cmp_r1: "Aloe vera dans les formules",
      home_cmp_r2: "Gamme cheveux, visage, barbe et corps",
      home_cmp_r3: "Options pour toute la famille",
      home_cmp_r4: "Sans sulfates, silicones ni parabènes",
      home_cmp_r5: "Badges sans tests sur les animaux et végan",
      home_cmp_r6: "Pour qui : indiqué sur chaque fiche",
      home_faq_eyebrow: "Des questions ?",
      home_faq_title: "Questions fréquentes",
      home_faq_q1: "Qu'est-ce qui distingue Uniko Beauties ?",
      home_faq_a1:
        "Nous sommes une marque botanique cheveux, visage, barbe et corps, menée par l'aloe vera — pas une marque de maquillage. Sans sulfates, silicones ni parabènes, avec des badges végan et sans tests sur les animaux.",
      home_faq_q2: "Qui peut utiliser les produits Uniko ?",
      home_faq_a2:
        "Vérifiez chaque fiche. YIRI, Hair Milk, Detangling Cream et Moisturizing Balm : hommes, femmes, enfants. Facial Spray, Mask Pouss+ et Xtremely Pretty Spray : femmes et filles. Rajel Beard Spray : hommes et garçons. Queeny Lotion : femmes, pas pendant la grossesse.",
      home_faq_q3: "Qu'ont de spécial vos ingrédients ?",
      home_faq_a3:
        "L'aloe vera traverse la gamme, avec vitamine E, karité ou sésame, cacao, basilic, hibiscus, menthe, tea tree, cannelle et clou de girofle — pour nettoyer, hydrater et les rituels capillaires de nuit.",
      home_faq_q4: "Comment suivre le rituel visage ?",
      home_faq_a4:
        "Nettoyez avec le savon YIRI : laissez poser quelques minutes, rincez (réappliquez le soir). Puis agitez le Facial Spray après YIRI, matin et soir, sans autres produits. Facial Spray : femmes et filles.",
      home_faq_q5: "Cheveux et barbe : comment faire ?",
      home_faq_a5:
        "Le shampoing aloe est pour cheveux et corps. Xtremely Pretty Spray et Queeny Lotion sont des rituels de nuit. Rajel : agiter et vaporiser sur toute la barbe, surtout le matin. Le baume s'applique sur tout le corps, bi idnillah.",
      home_faq_q6: "Quels sont les frais de livraison ?",
      home_faq_a6: "Des frais de livraison s'appliquent à toutes les commandes et sont affichés au paiement avant validation.",
      reviews_title: "Avis clients",
      reviews_meta: "5,0 · avis de la gamme",
      reviews_meta_aria: "Note moyenne 5 étoiles sur les avis Uniko",
      verified_buyer: "Acheteuse v\u00e9rifi\u00e9e",
      verified_review: "Avis v\u00e9rifi\u00e9",
      read_more: "Lire la suite",
      review_customer: "Client",
      r1_title: "Savon et spray",
      r1_body: "Ils sont incroyables, Allahumma baarik ! Le savon fait vraiment du bien \u00e0 ma peau. J'ai m\u00eame l'impression qu'il aide \u00e0 estomper mes taches, alhamdulillah.",
      r1_product: "Uniko Beauties \u2014 YIRI Soap & Facial Spray",
      r2_title: "Un des meilleurs savons",
      r2_body: "Je pr\u00e9f\u00e8re les savons en pain aux gels douche. J'ai d\u00e9couvert votre savon bio par ma femme. Il nettoie bien et enl\u00e8ve toute la salet\u00e9. Il a une belle odeur, n'ass\u00e8che pas ma peau, et c'est l'un des meilleurs savons naturels que j'aie essay\u00e9s.",
      r2_product: "Uniko Beauties \u2014 YIRI Soap",
      r3_title: "Savon, shampoing et lait",
      r3_body: "Assalamu alaykum ! Le savon pour le visage est absolument incroyable. C'est le seul que j'utilise maintenant. Le shampoing aloe vera est excellent aussi, et le hair milk a rendu mes cheveux tr\u00e8s doux d\u00e8s la premi\u00e8re utilisation.",
      r3_product: "Uniko Beauties \u2014 YIRI Soap, Aloe shampoo & Hair Milk",
      r4_title: "Hair Milk Goldy",
      r4_body: "Votre Goldy hair milk est tout simplement in\u00e9gal\u00e9 ! Mes boucles sont bien d\u00e9finies, bien hydrat\u00e9es, et mes cheveux poussent !",
      r4_product: "Uniko Beauties \u2014 Hair Milk Goldy Treasure",
      footer_tagline:
        "Beaut\u00e9 100 % naturelle | Cheveux, visage, barbe et corps",
      footer_shop: "Boutique",
      footer_customer: "Service client",
      footer_contact: "Contact",
      footer_about: "\u00c0 propos",
      footer_returns: "Retours et remboursements",
      returns_title: "Retours et remboursements",
      returns_intro: "Si une commande Uniko Beauties ne convient pas, vous pouvez demander un retour dans le d\u00e9lai ci-dessous. \u00c9crivez-nous avant d'envoyer le colis.",
      returns_h_window: "D\u00e9lai",
      returns_window: "Vous avez 14 jours \u00e0 compter du jour de livraison pour demander un retour.",
      returns_h_eligible: "Produits accept\u00e9s",
      returns_eligible: "Le produit doit \u00eatre non ouvert et non utilis\u00e9, dans son emballage d'origine, avec le sceau intact. Indiquez le num\u00e9ro de commande.",
      returns_h_not: "Produits non repris",
      returns_not: "Les soins d\u00e9j\u00e0 ouverts ou utilis\u00e9s (cheveux, visage, barbe, corps) ne sont pas repris, pour des raisons d'hygi\u00e8ne. Un produit ab\u00eem\u00e9 par l'usage apr\u00e8s ouverture n'est pas rembours\u00e9.",
      returns_h_damaged: "Article ab\u00eem\u00e9 ou incorrect",
      returns_damaged: "Si le colis arrive ab\u00eem\u00e9 ou fuyant, ou si le produit n'est pas celui command\u00e9, contactez-nous sous 2 jours avec le num\u00e9ro de commande et des photos. Nous rempla\u00e7ons l'article ou nous le remboursons, et les frais de retour sont \u00e0 notre charge.",
      returns_h_how: "Comment demander un retour",
      returns_how: "Envoyez le num\u00e9ro de commande par e-mail ou WhatsApp. Nous confirmons si le retour est accept\u00e9 et nous indiquons la suite. N'exp\u00e9diez rien avant cette confirmation.",
      returns_h_refund: "Remboursement",
      returns_refund: "Apr\u00e8s r\u00e9ception et v\u00e9rification du retour, le remboursement est renvoy\u00e9 sur le moyen de paiement d'origine sous 14 jours. Les frais de livraison pay\u00e9s ne sont rembours\u00e9s que si l'erreur vient de nous. Les frais de renvoi restent \u00e0 votre charge, sauf article ab\u00eem\u00e9, incorrect ou d\u00e9fectueux.",
      terms_title: "Conditions d'utilisation",
      terms_updated: "Derni\u00e8re mise \u00e0 jour : 25 novembre 2026.",
      terms_intro: "Ces conditions couvrent les achats sur le site Uniko Beauties. En passant commande, vous les acceptez.",
      terms_h_store: "La boutique",
      terms_store: "Uniko Beauties vend des soins botaniques pour les cheveux, le visage, la barbe et le corps. Les questions se posent par e-mail ou WhatsApp ci-dessous.",
      terms_h_orders: "Commandes",
      terms_orders: "Une commande est confirm\u00e9e lorsque vous recevez l'e-mail de commande. Nous pouvons annuler une commande si un produit est en rupture, si le paiement \u00e9choue, ou si les informations semblent incorrectes. En cas d'annulation, vous n'\u00eates pas d\u00e9bit\u00e9, ou tout paiement d\u00e9j\u00e0 pris est rembours\u00e9.",
      terms_h_prices: "Prix et paiement",
      terms_prices: "Le prix sur la fiche produit est le prix avant le paiement. Le montant au paiement est celui que vous r\u00e9glez, frais de livraison inclus s'ils sont affich\u00e9s. Nous pouvons changer les prix plus tard, mais une commande confirm\u00e9e garde le prix pay\u00e9. Le paiement passe par le checkout de ce site.",
      terms_h_delivery: "Livraison",
      terms_delivery: "Des frais de livraison s'appliquent \u00e0 toutes les commandes et sont affich\u00e9s au paiement avant validation. Les d\u00e9lais indiqu\u00e9s sont des estimations, pas une date garantie. Le risque du colis vous est transf\u00e9r\u00e9 lorsque le transporteur le marque livr\u00e9 \u00e0 l'adresse que vous avez donn\u00e9e.",
      terms_h_use: "Utilisation des produits",
      terms_use: "Lisez la fiche produit avant usage. Ce sont des cosm\u00e9tiques, pas des m\u00e9dicaments. Arr\u00eatez un produit si la peau r\u00e9agit, et contactez-nous. Queeny Lotion n'est pas destin\u00e9e aux femmes enceintes. Les autres produits pr\u00e9cisent pour qui ils sont sur leur fiche.",
      terms_h_returns: "Retours",
      terms_returns: "Les retours et remboursements suivent la page retours. Les produits ouverts ou utilis\u00e9s ne sont pas repris, sauf article re\u00e7u ab\u00eem\u00e9, incorrect ou d\u00e9fectueux.",
      terms_h_account: "Votre compte",
      terms_account: "Si vous cr\u00e9ez un compte, gardez l'acc\u00e8s priv\u00e9. Vous \u00eates responsable des commandes pass\u00e9es depuis votre compte.",
      terms_h_site: "Le site",
      terms_site: "Les photos, les textes et le nom Uniko Beauties sur ce site nous appartiennent. Vous ne pouvez pas les copier pour votre propre boutique. Nous pouvons mettre \u00e0 jour le site, un produit ou ces conditions. La version sur cette page est la version en vigueur.",
      terms_h_liability: "Limites",
      terms_liability: "Nous pr\u00e9parons les produits avec soin et les d\u00e9crivons aussi justement que possible. Nous ne sommes pas responsables d'un r\u00e9sultat li\u00e9 \u00e0 la fa\u00e7on d'utiliser un produit, ni d'un retard du transporteur. Rien ici ne retire les droits que vous avez d\u00e9j\u00e0 selon la loi de votre pays.",
      contact_title: "Contact",
      contact_intro: "\u00c9crivez-nous pour une commande, un produit ou un retour. Nous r\u00e9pondons par e-mail.",
      contact_name: "Nom",
      contact_email: "E-mail",
      contact_phone: "T\u00e9l\u00e9phone",
      contact_message: "Message",
      contact_send: "Envoyer",
      contact_success: "Merci. Votre message a bien \u00e9t\u00e9 envoy\u00e9.",
      contact_error: "V\u00e9rifiez le formulaire et r\u00e9essayez.",
      shipping_title: "Livraison",
      shipping_intro: "Nous envoyons les commandes Uniko Beauties \u00e0 l'adresse indiqu\u00e9e au paiement.",
      shipping_h_charges: "Frais de livraison",
      shipping_charges: "Des frais de livraison s'appliquent \u00e0 toutes les commandes. Le montant est calcul\u00e9 selon la commande et la destination, puis affich\u00e9 au paiement avant validation.",
      shipping_h_time: "D\u00e9lai",
      shipping_time: "Nous pr\u00e9parons la commande une fois le paiement confirm\u00e9. Le d\u00e9lai affich\u00e9 au paiement est une estimation, pas un jour garanti. Le transporteur peut prendre plus de temps le week-end et les jours f\u00e9ri\u00e9s.",
      shipping_h_track: "Suivi",
      shipping_track: "Quand le transporteur donne un num\u00e9ro de suivi, il est envoy\u00e9 \u00e0 l'e-mail de la commande.",
      shipping_h_address: "Adresse",
      shipping_address: "V\u00e9rifiez le nom, le t\u00e9l\u00e9phone et l'adresse avant de payer. Si un colis revient \u00e0 cause d'une mauvaise adresse, de nouveaux frais de livraison peuvent s'appliquer.",
      shipping_h_problem: "Colis ab\u00eem\u00e9 ou incomplet",
      shipping_problem: "Si le colis arrive ab\u00eem\u00e9, fuyant, ou avec le mauvais produit, contactez-nous sous 2 jours avec le num\u00e9ro de commande et des photos. Nous le rempla\u00e7ons ou nous le remboursons.",
      footer_shipping: "Livraison",
      footer_privacy: "Confidentialit\u00e9",
      footer_terms: "Conditions d'utilisation",
      footer_rewards_terms: "Conditions R\u00e9compenses",
      footer_contact_us: "Nous contacter",
      footer_stockist: "Trouver un revendeur",
      footer_wholesale: "Demandes grossistes",
      footer_media: "Demandes presse",
      footer_affiliate: "Devenir affili\u00e9",
      footer_newsletter: "Inscription newsletter",
      footer_story: "Notre histoire",
      footer_sustain: "Notre engagement durable",
      footer_certs: "Nos certifications",
      footer_testimonials: "T\u00e9moignages clients",
      footer_glossary: "Glossaire des ingr\u00e9dients",
      footer_awards: "Prix et distinctions",
      copyright: "\u00a9 2026 Uniko Beauties. Tous droits r\u00e9serv\u00e9s.",
      menu_open: "Ouvrir le menu",
      menu_close: "Fermer le menu",
      hero_alt:
        "Uniko Beauties \u2014 prenez soin de vous, naturellement",
      drawer_note: "Cheveux, visage, barbe et corps",
      search_label: "Recherche",
      search_placeholder: "Rechercher Uniko Beauties",
      search_submit: "Rechercher",
      search_none: "Aucun produit trouvé.",
      search_results: "résultats",
      cart_title: "Votre panier",
      cart_empty: "Votre panier est vide.",
      cart_subtotal: "Sous-total",
      currency_label: "Payer en",
      manual_pay_note:
        "Payez vous-même le total affiché. La livraison dépend du pays et ne dépasse généralement pas 20 $. Ensuite, téléversez le reçu.",
      cart_pay_note:
        "La livraison est ajoutée au paiement selon le pays, et elle ne dépasse généralement pas 20 $. Vous payez ce total vous-même, puis vous téléversez le reçu.",
      cart_checkout: "Paiement",
      cart_view: "Voir le panier",
      cart_update: "Mettre à jour",
      cart_continue: "Continuer les achats",
      cart_remove: "Retirer",
      pdp_qty: "Qté",
      collection_title: "Boutique",
      collection_count: "produits",
      collection_empty: "Aucun produit pour le moment.",
      orbit_line1: "Beaut\u00e9 botanique.",
      orbit_line2: "Nous sommes partout",
      shop_h1: "Boutique de soins naturels",
      search_h1: "Recherche",
      page_search_ph: "Rechercher des produits",
      page_search_label: "Rechercher des produits",
      about_h1: "À propos d'Uniko Beauties",
      about_p1: "Uniko Beauties, ce sont des soins botaniques pour les cheveux, le visage, la barbe et le corps, autour de l'aloe vera et des beurres végétaux. La gamme comprend le savon YIRI, la brume visage, le spray barbe Rajel, le lait capillaire Goldy Treasure, la lotion Queeny, le masque Pouss+ 2 en 1, la crème démêlante, le spray Xtremely Pretty, le shampoing à l'aloe vera et le baume hydratant.",
      about_p2: "Les formules sont sans sulfates, sans silicones et sans parabènes. Lisez toujours la fiche produit : certains rituels sont pour toute la famille, d'autres pour les femmes et les filles, le spray barbe Rajel est pour les hommes et les garçons, et la lotion Queeny n'est pas pour les femmes enceintes.",
      about_q: "Questions :",
      about_or: "ou",
      about_alt1: "Feuilles botaniques et aloe",
      about_alt2: "Plante d'aloe vera",
      about_alt3: "Feuilles d'aloe fraîches",
      fld_name: "Nom",
      fld_email: "E-mail",
      fld_phone: "Téléphone",
      fld_message: "Message",
      contact_send: "Envoyer",
      ship_h1: "Livraison",
      ship_intro: "Nous envoyons les commandes Uniko Beauties à l'adresse indiquée au paiement.",
      ship_h_charges: "Frais de livraison",
      ship_charges: "Les frais apparaissent au paiement et dépendent du pays. Ils ne dépassent généralement pas 20 $. Le Mali est à 8 $, l'Afrique de l'Ouest voisine à 12 $, le Maroc à 14 $, l'Europe et le Royaume-Uni à 16 $, et les autres pays à 20 $. Il s'agit d'une estimation : le montant peut être inférieur ou supérieur selon le pays/la ville. Le total affiché est le montant à payer.",
      ship_h_time: "Délai de livraison",
      ship_time: "Nous préparons la commande après confirmation du paiement. Le délai indiqué est une estimation, pas une date garantie. Le transporteur peut prendre plus de temps le week-end et les jours fériés.",
      ship_h_track: "Suivi",
      ship_track: "Quand le transporteur donne un numéro de suivi, il est envoyé à l'e-mail de la commande.",
      ship_h_address: "Adresse",
      ship_address: "Vérifiez le nom, le téléphone et l'adresse avant de commander. Si un colis revient à cause d'une mauvaise adresse, de nouveaux frais de livraison peuvent s'appliquer.",
      ship_h_damage: "Colis abîmé ou manquant",
      ship_damage: "Si le colis arrive abîmé, fuyant, ou avec le mauvais produit, contactez-nous sous 2 jours avec le numéro de commande et des photos. Nous le remplaçons ou le remboursons.",
      ship_returns_link: "Retours et remboursements",
      ret_h1: "Retours et remboursements",
      ret_intro: "Si une commande Uniko Beauties ne convient pas, vous pouvez demander un retour dans le délai ci-dessous. Écrivez-nous avant de renvoyer quoi que ce soit.",
      ret_h_time: "Délai",
      ret_time: "Vous avez 14 jours à compter de l'arrivée de la commande pour demander un retour.",
      ret_h_accept: "Ce que nous acceptons",
      ret_accept: "Le produit doit être non utilisé et non ouvert, dans son emballage d'origine, avec le sceau intact. Indiquez le numéro de commande.",
      ret_h_no: "Ce que nous ne reprenons pas",
      ret_no: "Les produits cheveux, visage, barbe et corps ouverts ou utilisés ne peuvent pas être retournés, pour l'hygiène. Un produit abîmé par l'usage après ouverture n'est pas remboursé.",
      ret_h_damage: "Article abîmé ou erroné",
      ret_damage: "Si le colis arrive abîmé ou fuyant, ou si le produit n'est pas celui commandé, contactez-nous sous 2 jours avec le numéro de commande et des photos. Nous remplaçons l'article ou le remboursons, et nous prenons le retour en charge.",
      ret_h_how: "Comment demander un retour",
      ret_how: "Envoyez le numéro de commande par e-mail ou WhatsApp. Nous confirmons si le retour est accepté et indiquons la suite. N'expédiez pas le colis avant notre confirmation.",
      ret_h_refund: "Remboursements",
      ret_refund: "Après réception et contrôle du retour, le remboursement revient sur le moyen de paiement d'origine sous 14 jours. Les frais de livraison payés sont remboursés seulement si l'erreur vient de nous. Les frais de retour sont à votre charge, sauf article abîmé, erroné ou défectueux.",
      terms_h1: "Conditions d'utilisation",
      terms_updated: "Dernière mise à jour : 25 novembre 2026.",
      terms_intro: "Ces conditions couvrent les achats sur le site Uniko Beauties. En passant commande, vous les acceptez.",
      terms_h_store: "La boutique",
      terms_store: "Uniko Beauties vend des soins botaniques pour les cheveux, le visage, la barbe et le corps. Les questions vont à",
      terms_h_orders: "Commandes",
      terms_orders: "Une commande est confirmée quand vous recevez l'e-mail de commande. Nous pouvons annuler une commande si un produit est en rupture, si le paiement n'aboutit pas, ou si les informations semblent incorrectes. Si nous annulons, vous n'êtes pas débité, ou tout paiement déjà reçu est remboursé.",
      terms_h_pay: "Prix et paiement",
      terms_pay: "Le total au paiement est le prix des produits plus la livraison. La livraison dépend du pays et ne dépasse généralement pas 20 $. Le paiement est manuel : Orange Money +223 90 35 85 45, compte bancaire 4862 0800 2504 6856, ou PayPal amirtech754@gmail.com. Payez ce total vous-même, puis téléversez le reçu sur la page de paiement.",
      terms_h_delivery: "Livraison",
      terms_delivery: "Des frais de livraison s'appliquent à toutes les commandes. Les délais indiqués sur le site sont des estimations, pas une date garantie. Le risque du colis vous est transféré quand le transporteur le marque livré à l'adresse que vous avez donnée.",
      terms_h_use: "Utilisation des produits",
      terms_use: "Lisez la fiche produit avant utilisation. Ces produits sont des cosmétiques, pas des médicaments. Arrêtez un produit si votre peau réagit, et contactez-nous. La lotion Queeny n'est pas pour les femmes enceintes.",
      terms_h_returns: "Retours",
      terms_returns: "Les retours et remboursements suivent la",
      terms_returns_link: "page retours",
      terms_returns2: "Les produits ouverts ou utilisés ne sont pas repris, sauf si l'article arrive abîmé, erroné ou défectueux.",
      terms_h_site: "Le site",
      terms_site: "Les photos, les textes et le nom Uniko Beauties sur ce site nous appartiennent. Vous ne pouvez pas les copier pour votre propre boutique.",
      terms_h_limits: "Limites",
      terms_limits: "Nous préparons les produits avec soin et les décrivons aussi exactement que possible. Nous ne sommes pas responsables des résultats qui dépendent de la façon d'utiliser un produit, ni des retards du transporteur. Rien ici n'enlève les droits que vous avez déjà selon la loi de votre pays.",
      cart_page: "Panier",
      cart_place: "Passer la commande",
      co_h1: "Passer la commande",
      co_lead: "Ce site ne prélève pas le paiement. Vous envoyez le total vous-même, puis vous téléversez le reçu.",
      co_s1: "Choisissez le pays de livraison. Le total apparaît ci-dessous.",
      co_s2: "Payez ce total exact par Orange Money, virement bancaire ou PayPal.",
      co_s3: "Photographiez le reçu et téléversez-le ici.",
      co_s4: "Appuyez sur envoyer. Nous vérifions le reçu, puis nous préparons le colis.",
      co_country: "Pays de livraison",
      co_select: "Choisissez votre pays",
      co_ml: "Mali — 8 $",
      co_bf: "Burkina Faso — 12 $",
      co_sn: "Sénégal — 12 $",
      co_ci: "Côte d'Ivoire — 12 $",
      co_gn: "Guinée — 12 $",
      co_ne: "Niger — 12 $",
      co_bj: "Bénin — 12 $",
      co_tg: "Togo — 12 $",
      co_mr: "Mauritanie — 12 $",
      co_ma: "Maroc — 14 $",
      co_fr: "France — 16 $",
      co_be: "Belgique — 16 $",
      co_es: "Espagne — 16 $",
      co_de: "Allemagne — 16 $",
      co_it: "Italie — 16 $",
      co_nl: "Pays-Bas — 16 $",
      co_gb: "Royaume-Uni — 16 $",
      co_us: "États-Unis — 20 $",
      co_ca: "Canada — 20 $",
      co_ae: "Émirats arabes unis — 20 $",
      co_sa: "Arabie saoudite — 20 $",
      co_other: "Autres pays — 20 $",
      co_name: "Nom complet",
      co_address: "Adresse",
      co_city: "Ville",
      co_where: "Où envoyer le paiement",
      co_bank: "Compte bancaire",
      co_notes: "Notes",
      co_receipt: "Reçu de paiement",
      co_receipt_hint: "JPG, PNG, WebP, GIF ou PDF de moins de 8 Mo. La photo est envoyée sur notre e-mail.",
      co_send: "Envoyer la commande et le reçu",
      ty_h1: "Commande envoyée",
      ty_fallback: "Merci. Si cette page a été ouverte directement, retournez à la boutique et passez la commande depuis le paiement.",
      ty_slip_h: "Envoyer le reçu",
      ty_slip_lead: "Après le paiement, envoyez une photo du reçu pour que nous voyions que la commande est payée.",
      ty_order: "Numéro de commande",
      ty_email: "Votre e-mail",
      ty_slip: "Reçu de paiement",
      ty_send: "Envoyer le reçu",
      ty_home: "Retour à l'accueil",
      who_all: "Pour tous les types de peau et de cheveux",
      aloe_for: "Shampoing pour cheveux naturels et locks",
      who_women: "Pour qui : femmes, filles",
      who_family: "Pour qui : hommes, femmes, enfants — toute la famille",
      who_pregnant: "Pour qui : femmes (pas pour les femmes enceintes)",
      who_men: "Pour qui : hommes, garçons",
      pdp_certs_body: "Formules non testées sur les animaux et véganes. Soins botaniques sans sulfate, sans silicone et sans parabène.",
      var_lock: "Shampoing pour locks",
      var_natural: "Shampoing pour cheveux naturels",
    },
  };

  const PRODUCT_TITLES_FR = {
    "aloe-vera-shampoo": "Shampoing \u00e0 l'aloe vera",
    "xtremely-pretty-spray": "Spray Xtremely Pretty",
    "hair-milk": "Lait capillaire Goldy Treasure",
    "mask-pouss-2-in-1": "Masque Pouss+ 2-en-1",
    "detangling-cream": "Cr\u00e8me d\u00e9m\u00ealante",
    "queeny-lotion": "Lotion Queeny",
    "yiri-soap": "Savon YIRI",
    "facial-spray": "Brume visage",
    "rajel-beard-spray": "Spray \u00e0 barbe Rajel",
    "moisturizing-balm": "Baume hydratant",
  };

  const REAL_CUSTOMER_TESTIMONIALS = {
    en: [
      {
        name: "Customer",
        title: "Easy wash and detangling",
        body: "I used the 2-in-1 shampoo on her hair and it was perfect. It was so slippery that I could wash and detangle her hair without any complaints. I can't wait to use it on myself.",
      },
      {
        name: "Customer",
        title: "Soap for skin and pimples",
        body: "The soap is really good. One thing I love about it is that it is mild and helped me get rid of pimples I had been dealing with for a long time.",
      },
      {
        name: "Customer",
        title: "Thicker and longer lasting",
        body: "It felt thicker and longer lasting than regular shampoos. I could tell you used more real materials than the big brand shampoos.",
      },
      {
        name: "Customer",
        title: "Natural face soap",
        body: "I am an amateur of solid soaps rather than shower gels. I discovered this organic soap through a friend. It washes well, removes dirt and is gentle on the skin.",
      },
      {
        name: "Customer",
        title: "Soft face and clean skin",
        body: "This is a face soap I use regularly. It washes well and removes all grease. The scent is pleasant and it does not dry out the skin.",
      },
      {
        name: "Customer",
        title: "Defined, hydrated curls",
        body: "My curls are now well defined, hydrated and growing. The Goldy hair milk is simply unmatched!",
      },
      {
        name: "Customer",
        title: "Perfect shampoo for hair",
        body: "I used the shampoo and it was perfect. It made washing and detangling so easy, and I will happily use it again.",
      },
    ],
    fr: [
      {
        name: "Cliente",
        title: "Lavage et démêlage faciles",
        body: "J'ai utilisé le shampoing 2-en-1 sur ses cheveux et c'était parfait. Il facilite beaucoup le lavage et le démêlage.",
      },
      {
        name: "Cliente",
        title: "Savon doux contre les boutons",
        body: "Le savon est vraiment bon. J'aime surtout qu'il soit doux : il m'a aidée à me débarrasser des boutons que je supportais depuis longtemps.",
      },
      {
        name: "Client",
        title: "Épais et longue durée",
        body: "Il semblait plus épais et plus long à utiliser que les shampoings classiques. Les matières semblent plus naturelles que celles des grandes marques.",
      },
      {
        name: "Client",
        title: "Savon naturel pour le visage",
        body: "Je suis amateur de savons solides plutôt que de gels douche. J'ai découvert ce savon bio grâce à ma femme. Il lave bien et n'assèche pas la peau.",
      },
      {
        name: "Cliente",
        title: "Peau propre et douce",
        body: "Le savon pour le visage est top. Je l'utilise souvent : il lave bien, retire toute la graisse et laisse une bonne sensation sur la peau.",
      },
      {
        name: "Cliente",
        title: "Boucles hydratées",
        body: "Mes boucles sont bien définies, hydratées et poussent bien. Le hair milk Goldy est tout simplement incomparable.",
      },
      {
        name: "Cliente",
        title: "Shampoing parfait",
        body: "J'ai utilisé le shampoing et il était parfait. Il rend le lavage et le démêlage beaucoup plus faciles.",
      },
    ],
  };

  function applyRealCustomerTestimonials(lang) {
    const testimonials = REAL_CUSTOMER_TESTIMONIALS[lang] || REAL_CUSTOMER_TESTIMONIALS.en;
    const cards = document.querySelectorAll(".review-card");
    const pdp = document.querySelector("[data-uniko-pdp][data-product-handle]");
    const handle = pdp ? pdp.getAttribute("data-product-handle") : "";

    let selectedIndexes = [0, 1, 2, 3, 4, 5, 6];
    if (handle === "aloe-vera-shampoo") {
      selectedIndexes = [2, 6, 0];
    } else if (handle === "mask-pouss-2-in-1") {
      selectedIndexes = [0, 6, 2];
    } else if (handle === "hair-milk") {
      selectedIndexes = [5, 6, 2];
    } else if (handle === "yiri-soap") {
      selectedIndexes = [3, 1, 4];
    } else if (handle === "facial-spray") {
      selectedIndexes = [4, 3, 1];
    } else if (
      handle === "detangling-cream" ||
      handle === "queeny-lotion" ||
      handle === "xtremely-pretty-spray" ||
      handle === "rajel-beard-spray"
    ) {
      selectedIndexes = [5, 2, 6];
    } else if (handle === "moisturizing-balm") {
      selectedIndexes = [4, 1, 5];
    }

    cards.forEach((card, index) => {
      const testimonial =
        testimonials[selectedIndexes[index] ?? selectedIndexes[index % selectedIndexes.length]];
      if (!testimonial) return;

      const name = card.querySelector(".review-card-name");
      const title = card.querySelector(".review-card-title");
      const body = card.querySelector(".review-card-body");
      const badge = card.querySelector(".review-verified span");

      if (name) name.textContent = testimonial.name;
      if (title) title.textContent = testimonial.title;
      if (body) body.textContent = testimonial.body;
      if (badge) badge.textContent = lang === "fr" ? "Témoignage client" : "Customer testimonial";
    });

    document.querySelectorAll(".reviews-meta").forEach((meta) => {
      const metaText = meta.querySelector("[data-i18n]");
      if (metaText) {
        metaText.textContent =
          lang === "fr" ? "5,0 · 7 témoignages" : "5.0 · 7 testimonials";
      }
    });
  }

  function applyLanguage(lang) {
    const pack = T[lang] || T.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !(key in pack)) return;

      if (el.dataset.i18nMode === "html") {
        const tail = el.querySelector("[data-i18n-suffix]");
        if (tail) {
          el.childNodes.forEach((node) => {
            if (node === tail) return;
            if (node.nodeType === Node.TEXT_NODE) node.remove();
          });
          el.insertBefore(document.createTextNode(pack[key] + " "), tail);
        } else {
          el.textContent = pack[key];
        }
      } else {
        el.textContent = pack[key];
      }
    });

    function setProductTitle(el, handle) {
      if (!el.hasAttribute("data-product-title-en")) {
        el.setAttribute("data-product-title-en", el.textContent);
      }

      const originalTitle = el.getAttribute("data-product-title-en");
      el.textContent =
        lang === "fr" && PRODUCT_TITLES_FR[handle]
          ? PRODUCT_TITLES_FR[handle]
          : originalTitle;
    }

    document.querySelectorAll("[data-product-title]").forEach((el) => {
      setProductTitle(el, el.getAttribute("data-product-title"));
    });

    document
      .querySelectorAll("[data-uniko-pdp][data-product-handle]")
      .forEach((pdp) => {
        const handle = pdp.getAttribute("data-product-handle");
        pdp
          .querySelectorAll(
            ".uniko-pdp-title, .uniko-pdp-sticky-title, .review-product-name, .is-highlight",
          )
          .forEach((el) => setProductTitle(el, handle));
      });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && key in pack) el.setAttribute("aria-label", pack[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && key in pack) el.setAttribute("alt", pack[key]);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && key in pack) el.setAttribute("placeholder", pack[key]);
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-current", active ? "true" : "false");
    });

    applyRealCustomerTestimonials(lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* ignore */
    }

    document.dispatchEvent(new CustomEvent("uniko-lang", { detail: lang }));
  }

  function initLangSwitch() {
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        const lang = btn.getAttribute("data-set-lang");
        if (lang === "en" || lang === "fr") applyLanguage(lang);
      });
    });

    let saved = "en";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "fr" || stored === "en") saved = stored;
    } catch (_) {
      /* ignore */
    }

    applyLanguage(saved);
  }

  window.UnikoI18n = { applyLanguage, initLangSwitch, T };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLangSwitch);
  } else {
    initLangSwitch();
  }
})();