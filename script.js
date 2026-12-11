let price24 = 0; // سعر جرام عيار 24 بالجنيه

async function loadPrice() {
  try {
    // سعر الأونصة بالدولار
    const gold = await fetch("https://api.gold-api.com/price/XAU").then(r => r.json());
    // سعر الدولار بالجنيه
    const rates = await fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json());

    // الأونصة = 31.1035 جرام
    price24 = (gold.price / 31.1035) * rates.rates.EGP;

    document.getElementById("price").innerText =
      "سعر جرام عيار 24 اليوم: " + price24.toFixed(2) + " جنيه";
  } catch (e) {
    document.getElementById("price").innerText = "حصل خطأ في تحميل السعر";
  }
}

function calculate() {
  const karat = Number(document.getElementById("karat").value);
  const grams = Number(document.getElementById("grams").value);
  const making = Number(document.getElementById("making").value);

  if (!price24 || !grams) {
    document.getElementById("result").innerText = "اكتب عدد الجرامات";
    return;
  }

  const gramPrice = price24 * karat / 24;
  const goldTotal = gramPrice * grams;
  const makingTotal = making * grams;
  const total = goldTotal + makingTotal;

  document.getElementById("result").innerHTML =
    "سعر جرام عيار " + karat + ": " + gramPrice.toFixed(2) + " جنيه<br>" +
    "سعر الدهب: " + goldTotal.toFixed(2) + " جنيه<br>" +
    "المصنعية: " + makingTotal.toFixed(2) + " جنيه<br>" +
    "<b>الإجمالي: " + total.toFixed(2) + " جنيه</b>";
}

loadPrice();
