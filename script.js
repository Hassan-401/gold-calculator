let price24 = 0;
// متغير بنحفظ فيه سعر جرام عيار 24 بالجنيه، وبيبدأ بصفر لحد ما السعر يتحمّل

async function loadPrice() {
// دالة بتجيب سعر الدهب من النت، وكلمة async معناها إنها بتستنى ردود من النت

  try {
  // بنجرب ننفذ الكود اللي جوه، ولو حصل أي خطأ بنروح على catch

    const gold = await fetch("https://api.gold-api.com/price/XAU").then(r => r.json());
    // بنطلب سعر أونصة الدهب بالدولار من الـ API، ونحوّل الرد لـ JSON ونحفظه في gold

    const rates = await fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json());
    // بنطلب أسعار العملات مقابل الدولار، ونحفظ الرد في rates

    price24 = (gold.price / 31.1035) * rates.rates.EGP;
    // بنقسم سعر الأونصة على 31.1035 (عدد جرامات الأونصة) ونضربه في سعر الدولار بالجنيه، فيطلع سعر جرام عيار 24

    document.getElementById("price").innerText =
    // بنجيب العنصر اللي الـ id بتاعه price في الصفحة ونغيّر النص اللي فيه

      "سعر جرام عيار 24 اليوم: " + price24.toFixed(2) + " جنيه";
      // النص اللي هيظهر، و toFixed(2) بتخلي الرقم فيه رقمين بس بعد العلامة العشرية

  } catch (e) {
  // لو حصل خطأ (مثلًا مفيش نت) بننفذ الكود ده

    document.getElementById("price").innerText = "حصل خطأ في تحميل السعر";
    // بنكتب رسالة خطأ مكان السعر

  }
  // نهاية catch

}
// نهاية دالة loadPrice

function calculate() {
// دالة الحساب، بتشتغل لما المستخدم يدوس على زرار "احسب"

  const karat = Number(document.getElementById("karat").value);
  // بناخد العيار اللي المستخدم اختاره (24 أو 21 أو 18) ونحوّله لرقم

  const grams = Number(document.getElementById("grams").value);
  // بناخد عدد الجرامات اللي المستخدم كتبه ونحوّله لرقم

  const making = 115;
  // المصنعية للجرام، وهي ثابتة 115 جنيه

  if (!price24 || !grams) {
  // لو السعر لسه ما اتحمّلش، أو المستخدم ما كتبش عدد الجرامات

    document.getElementById("result").innerText = "اكتب عدد الجرامات";
    // بنعرض رسالة تطلب منه يكتب عدد الجرامات

    return;
    // بنخرج من الدالة ومش بنكمّل الحساب

  }
  // نهاية الشرط

  const gramPrice = price24 * karat / 24;
  // سعر جرام العيار المختار = سعر عيار 24 × العيار ÷ 24 (مثلًا عيار 21 = 21 على 24 من سعر عيار 24)

  const goldTotal = gramPrice * grams;
  // سعر الدهب كله = سعر الجرام × عدد الجرامات

  const makingTotal = making * grams;
  // المصنعية كلها = مصنعية الجرام × عدد الجرامات

  const total = goldTotal + makingTotal;
  // الإجمالي = سعر الدهب + المصنعية

  document.getElementById("result").innerHTML =
  // بنكتب النتيجة جوه العنصر اللي الـ id بتاعه result، و innerHTML بتسمح نستخدم تاجات زي <br> و <b>

    "سعر جرام عيار " + karat + ": " + gramPrice.toFixed(2) + " جنيه<br>" +
    // السطر الأول: سعر الجرام، و <br> معناها سطر جديد

    "سعر الدهب: " + goldTotal.toFixed(2) + " جنيه<br>" +
    // السطر التاني: سعر الدهب من غير مصنعية

    "المصنعية: " + makingTotal.toFixed(2) + " جنيه<br>" +
    // السطر التالت: إجمالي المصنعية

    "<b>الإجمالي: " + total.toFixed(2) + " جنيه</b>";
    // السطر الأخير: الإجمالي بخط عريض بسبب <b>

}
// نهاية دالة calculate

loadPrice();
// بنشغّل دالة loadPrice أول ما الصفحة تفتح عشان السعر يتحمّل على طول
