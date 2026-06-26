export const pricingMatrix = {
  Starter: {
    base: 19,
    features: [
      "5 Projects",
      "Basic Analytics",
      "Email Support",
    ],
  },
  Pro: {
    base: 49,
    features: [
      "Unlimited Projects",
      "Advanced Analytics",
      "Priority Support",
    ],
  },
  Enterprise: {
    base: 99,
    features: [
      "Unlimited Everything",
      "Dedicated Manager",
      "24/7 Support",
    ],
  },
};

export const currencies = {
  USD: { symbol: "$", multiplier: 1 },
  INR: { symbol: "₹", multiplier: 83 },
  EUR: { symbol: "€", multiplier: 0.92 },
};