export const typography = {
  heading: {
    h1: { size: "56px", weight: 600, lineHeight: "68px" },
    h2: { size: "44px", weight: 600, lineHeight: "52px" },
    h3: { size: "32px", weight: 600, lineHeight: "40px" },
    h4: { size: "24px", weight: 600, lineHeight: "32px" },
    h5: { size: "20px", weight: 600, lineHeight: "28px" },
  },

  body: {
    lg: { size: "18px", weight: 400, lineHeight: "28px" },
    md: { size: "16px", weight: 400, lineHeight: "26px" },
    sm: { size: "14px", weight: 400, lineHeight: "22px" },
  },

  ui: {
    title: { size: "18px", weight: 500, lineHeight: "24px" },
    label: { size: "12px", weight: 500, lineHeight: "16px" },
    caption: { size: "12px", weight: 400, lineHeight: "16px" },
    badge: { size: "10px", weight: 600, lineHeight: "12px" },
  },

  emphasis: {
    strong: { weight: 600 },
  },
} as const;
