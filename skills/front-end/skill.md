project:
  name: "Harsa Batik Landing Page"
  brand_name: "Harsa Batik"
  industry: "Fashion / busana batik"
  website_type: "E-COMMERCE (landing page katalog)"
  primary_market: "Indonesia"
  language: "Bahasa Indonesia"
  main_goal: "SALES"
  secondary_goal: "BRAND AWARENESS"
  target_audience: "Pria dan wanita yang mencari busana batik modern untuk kerja, acara, dan sehari-hari"
  desired_user_action: "Menelusuri katalog dan menambahkan produk ke keranjang"
  official_website: "NOT_PROVIDED"

design:
  design_direction: "Krem hangat, coklat sogan, indigo, dan saffron; serif tinggi-kontras; motif batik sebagai bahasa visual"
  brand_guidelines: "NOT_PROVIDED"
  logo_assets: "NOT_PROVIDED (logo teks sementara: HARSA / BATIK)"
  visual_references:
    - "Lunea landing page (gambar referensi dari pengguna)"
    - "https://batiksolo.com/"
  existing_assets:
    - "public/images/hero.jpg (foto tiga model, resolusi 768 px)"
    - "public/images/men1.jpg, public/images/men2.jpg"
  brand_personality: ["hangat", "berbudaya", "modern"]
  preferred_style: "AUTO"
  avoid_styles: ["template SaaS generik"]
  preserve_existing_design: true

content:
  page_language: "id"
  tone_of_voice: "ramah, sederhana, tidak berlebihan"
  key_messages: ["Batik untuk gaya khas Anda", "Motif klasik, potongan modern"]
  required_sections: ["Hero", "Kategori motif", "Katalog per potong", "CTA dengan gambar batik", "Carousel Instagram", "Footer"]
  optional_sections: ["Keunggulan (3 poin)"]
  verified_business_information: "NOT_PROVIDED"
  dummy_content_allowed: true   # nama produk, harga, handle Instagram = DUMMY (lihat src/lib/data.ts)

technical:
  nextjs_version: "DETECT_FROM_PACKAGE_JSON (terpasang: 16.x)"
  package_manager: "npm"
  typescript: true
  styling: "CSS global (src/app/globals.css)"
  component_library: "NONE"
  icon_library: "SVG inline"
  animation: { enabled: true, preferred_library: "GSAP (loader exit, ScrollTrigger katalog); CSS untuk intro loader dan hover" }
  three_d: { enabled: false, preferred_library: "NOT_PROVIDED" }
  backend_or_api: "NOT_PROVIDED"
  deployment_target: "AUTO"

seo:
  enabled: true
  primary_keyword: "batik modern"
  secondary_keywords: ["kemeja batik", "kimono batik", "outer batik", "motif batik"]
  public_domain: "NOT_PROVIDED"
  indexing: "REVIEW"
  structured_data: "ONLY_WHEN_APPLICABLE_AND_VERIFIED"

responsive: { mobile: true, tablet: true, desktop: true, mobile_first: true }

constraints:
  performance_priority: "STANDARD"
  accessibility_target: "WCAG 2.2 AA where practical"
  reduced_motion: true
  browser_support: "AUTO"
  other_constraints: ["Ganti semua data DUMMY sebelum rilis"]

deliverables:
  mode: "BUILD"
  expected_output: ["WORKING IMPLEMENTATION", "SUMMARY OF CHANGES", "VERIFICATION RESULTS"]
  include_handoff_notes: true