const EN = {
  crore: "crore",
  lakh: "lakh",
  thousand: "thousand",
  hundred: "hundred",
  rupees: "rupees",
  paise: "paise",
  zero: "zero rupees",
};

const TE_INTERMEDIATE = {
  crore: "కోట్ల",
  lakh: "లక్షల",
  thousand: "వేల",
  hundred: "వందల",
  rupees: "రూపాయల",
};

const TE_FINAL = {
  crore: "కోట్లు",
  lakh: "లక్షలు",
  thousand: "వేలు",
  hundred: "వందలు",
  rupees: "రూపాయలు",
  paise: "పైసలు",
  zero: "సున్నా రూపాయలు",
};

export function formatIndianRupeeWords(amount, lang) {
  if (!Number.isFinite(amount) || amount < 0) return "";
  const isTe = lang === "te";

  const rupees = Math.floor(amount);
  const paise = Math.round((amount - rupees) * 100);

  const crore = Math.floor(rupees / 10000000);
  const lakh = Math.floor((rupees % 10000000) / 100000);
  const thousand = Math.floor((rupees % 100000) / 1000);
  const hundred = Math.floor((rupees % 1000) / 100);
  const rest = rupees % 100;

  const groups = [];
  if (crore) groups.push({ count: crore, denom: "crore" });
  if (lakh) groups.push({ count: lakh, denom: "lakh" });
  if (thousand) groups.push({ count: thousand, denom: "thousand" });
  if (hundred) groups.push({ count: hundred, denom: "hundred" });
  if (rest) groups.push({ count: rest, denom: null });

  if (!groups.length && !paise) {
    return isTe ? TE_FINAL.zero : EN.zero;
  }

  const hasRupees = groups.length > 0;
  const hasPaise = paise > 0;

  const parts = groups.map((g) => {
    if (!g.denom) return `${g.count}`;
    const word = isTe ? TE_INTERMEDIATE[g.denom] : EN[g.denom];
    return `${g.count} ${word}`;
  });

  let text = parts.join(" ");
  if (hasRupees) {
    const rupeesWord = isTe
      ? hasPaise
        ? TE_INTERMEDIATE.rupees
        : TE_FINAL.rupees
      : EN.rupees;
    text += ` ${rupeesWord}`;
  }
  if (hasPaise) {
    const paiseWord = isTe ? TE_FINAL.paise : EN.paise;
    text += ` ${paise} ${paiseWord}`;
  }
  return text;
}