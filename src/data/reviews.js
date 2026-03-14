import { products } from "./products";

const NAMES = [
  "Mert Y.",
  "Can B.",
  "Umut K.",
  "Alp T.",
  "Burak A.",
  "Ece N.",
  "Ozan D.",
  "Sude A.",
  "Kaan E.",
  "Elif T.",
  "Arda C.",
  "Deniz M.",
];

const CITIES = ["İstanbul", "Ankara", "İzmir", "Bursa", "Kocaeli", "Antalya", "Eskişehir", "Adana"];
const DATES = ["1 gün önce", "2 gün önce", "4 gün önce", "6 gün önce", "1 hafta önce", "9 gün önce", "2 hafta önce"];
const SIZES = ["S", "M", "L", "XL"];
const FITS = ["tam", "rahat", "dar kalıp"];
const PHOTO_POOL = [
  "/photos/1.webp",
  "/photos/2.webp",
  "/photos/3.jpg",
  "/photos/4.webp",
  "/photos/ana%20men%C3%BC.webp",
];

const COMMENT_POOL = [
  "Kumaş kalitesi premium hissettiriyor, gün içinde formunu koruyor.",
  "Dikiş ve kalıp gerçekten iyi, ürün fotoğraflarına yakın geliyor.",
  "Beklediğimden daha tok bir duruşu var, kombinlemesi kolay.",
  "İlk siparişte beden tam oldu, kullanımda rahat hissettiriyor.",
  "Fiyat-performans dengesi güçlü, özellikle kesimini beğendim.",
  "Paketleme özenliydi, teslimat sonrası üründen memnun kaldım.",
  "Renk tonu ve dokusu premium çizgiyi net şekilde yansıtıyor.",
  "Günlük kullanımda hem rahat hem de şık duruyor.",
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(list) {
  return list[randomInt(0, list.length - 1)];
}

function sampleUnique(list, count) {
  const pool = [...list];
  const result = [];
  const safeCount = Math.min(count, pool.length);
  for (let i = 0; i < safeCount; i += 1) {
    const index = randomInt(0, pool.length - 1);
    result.push(pool[index]);
    pool.splice(index, 1);
  }
  return result;
}

function buildComment(productName) {
  const first = pick(COMMENT_POOL);
  const second = pick(COMMENT_POOL);
  return `${productName} için ${first} ${second}`;
}

function buildReview(product, index) {
  const wantsImages = Math.random() < 0.35;
  const imageCount = wantsImages ? randomInt(1, 3) : 0;
  const images = imageCount ? sampleUnique(PHOTO_POOL, imageCount) : [];
  return {
    id: `rv-${product.id}-${index + 1}`,
    productId: product.id,
    author: pick(NAMES),
    city: pick(CITIES),
    rating: randomInt(4, 5),
    date: pick(DATES),
    text: buildComment(product.name),
    verified: Math.random() < 0.72,
    meta: {
      size: pick(SIZES),
      fit: pick(FITS),
    },
    images,
  };
}

export const reviews = products.flatMap((product) => {
  const count = randomInt(1, 5);
  return Array.from({ length: count }, (_, index) => buildReview(product, index));
});
