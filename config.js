window.TOTA_CONFIG = {
  links: {
    booking: "",   // STEKINAの本人予約ページ
    line: "",      // 公式LINEの友だち追加・相談URL
    instagram: "", // 本人のInstagram
    access: ""     // 店舗のGoogle Maps
  },
  salon: {
    name: "", address: "", station: "", walk: "", hours: "", closed: ""
  },
  siteUrl: "",
  ga4: "",
  // 指示書の料金・時間。正式な掲載条件は公開前に確認してください。
  menus: {
    care: { price: "19,800円〜", duration: "約4時間", description: "ダメージに配慮しながら、透明感のあるハイトーンへ。" },
    effect: { price: "24,000円〜", duration: "約4.5時間", description: "立体感・透明感を引き出すワンランク上のブリーチカラー。" },
    design: { price: "26,000円〜", duration: "約5時間", description: "お客様一人ひとりに合わせたオーダーメイドのデザインカラー。" },
    double: { price: "28,000円〜", duration: "約6時間", description: "より明るく、繊細なハイトーンを求める方へ。" }
  },
  // 掲載許可済みの施術写真のみ。例 { category: "white", image: "./assets/images/styles/client.webp", title: "掲載名", description: "確認済みの説明", alt: "見た目の説明" }
  gallery: [],
  // キーは white, milk, inner。項目は beforeImage, afterImage, before, after, treatment, bleach, description。
  cases: {},
  // 掲載許可済みの口コミのみ。項目は title, text, age, menu, image（任意）。
  reviews: []
};
````
