// dars23 exam
// 101.Funksiya butun son qabul qilsa, 1dan ushbu butun
// songacha bo’lgan sonlar yig’indisini qaytarsin.
function bir(son) {
  count = 0;
  for (let i = 1; i <= son; i++) {
    count += i;
  }
  return count;
}
console.log(bir(10));

// 102.Funskiya son va object qabul qiladi. Objectni ichida min va
// max degan propertilar mavjud. Agar ushbu son min va maxni
// oralig’ida bo’lsa funksiya true qaytarsin, aks holda false
function obj(son, obyekt) {
  return son >= obyekt.min && son <= obyekt.max;
}
console.log(obj(4, { min: 0, max: 5 }));

// 103.Funksiya son qabul qiladi, agar ushbu sonni kvadratga
// ko’tarsak, ushbu natijaning oxirigi qiymati sonning o’ziga teng
// bo’lsa funksiya true qaytarsin, aks holda false.
function kvadrat(son) {
  if (son.toString().endsWith(son)) {
    return true;
  }
  return false;
}
console.log(kvadrat(6));

// 104.Funksiya massiv qabul qiladi. Funksiya massivning elementlariga o’sha elementning indexini qo’shgan holda yangi
// massiv qaytarsin.
function indqow(arr) {
  let count = [];
  for (let i = 0; i < arr.length; i++) {
    count.push(arr[i] + i);
  }
  return count;
}
console.log(indqow([1, 2, 3, 4, 5]));

// 105.Funksiya ichimliklar massivini qabul qiladi. Funksiya
// ichida shakari yo’q ichimlilarinigina qaytarishi kerak. Ichida
// shakari bor ichimliklar ro’yxati:
function drinks(arr) {
  count = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== "cola" && arr[i] !== "fanta") {
      count.push(arr[i]);
    }
  }
  return count;
}
console.log(drinks(["fanta", "cofee", "water"]));

// 106.Funksiya son qabul qilsa, Funksiya ushbu sonda nechta
// raqam borligini qaytarsin
function sana(son) {
  return son.toString().length;
}
console.log(sana(1234));

// 107.Funksiya son qabu qilsa, ushbu funksiya sonning raqamlari
// o’rni istalgancha almashtirib eng katta hosil bo’lishi mumkin
// bo’lgan sonni qaytarsin
function maximal(son) {
  let raqamlar = String(son).split("");

  for (let i = 0; i < raqamlar.length; i++) {
    for (let j = i + 1; j < raqamlar.length; j++) {
      if (raqamlar[i] < raqamlar[j]) {
        let temp = raqamlar[i];
        raqamlar[i] = raqamlar[j];
        raqamlar[j] = temp;
      }
    }
  }

  return Number(raqamlar.join(""));
}

console.log(maximal(123));

// 108.Funksiya 2ta sonlar oralig’ini qabul qiladi. Funksiya ushbu
// oraliqdan bironta random son qaytarsin
function randomSon(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomSon(1, 10));

// 109.Funksiya son qabul qiladi. Ushbu funksiya ushbu son narisistik son bo’lsa true qaytarsin, aks holda false. Narissistik son
// degani sonning har bir raqamini sonning uzunligi miqdorida
// darajaga ko’tarib qo’shib chiqilganda o’ziga teng bo’lgan son.
function narsissistikMi(son) {
  const raqamlar = String(son).split("");
  const uzunlik = raqamlar.length;
  let yigindi = 0;

  for (let i = 0; i < uzunlik; i++) {
    yigindi += Number(raqamlar[i]) ** uzunlik;
  }

  return yigindi === son;
}

// Sinov uchun misollar:
console.log(narsissistikMi(153));

// 110.Funksiya string qabul qiladi.Funksiya ushbu stringda
// nechta katta harf ishtirok etganin qaytarsin
function kattaHarflarSoni(matn) {
  let soni = 0;

  for (let i = 0; i < matn.length; i++) {
    if (matn[i] >= "A" && matn[i] <= "Z") {
      soni++;
    }
  }

  return soni;
}

// Sinov uchun misollar:
console.log(kattaHarflarSoni("Salom Dunyo"));
