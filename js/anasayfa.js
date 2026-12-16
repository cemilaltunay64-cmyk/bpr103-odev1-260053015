import { ortakBaslat } from "./ortak.js";
import { menu } from "./menuVerisi.js";

ortakBaslat();

const oneCikanlarAlani = document.getElementById("one-cikanlar");

function oneCikanlariCiz() {
  if (!oneCikanlarAlani) return;

  const secilenler = menu.filter((u) => u.yeni).slice(0, 3);
  const gosterilecekler = secilenler.length > 0 ? secilenler : menu.slice(0, 3);

  oneCikanlarAlani.textContent = "";

  for (let i = 0; i < gosterilecekler.length; i++) {
    const urun = gosterilecekler[i];

    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    if (urun.yeni) {
      const etiket = document.createElement("span");
      etiket.classList.add("etiket-yeni");
      etiket.textContent = "Yeni";
      kart.append(etiket);
    }

    const img = document.createElement("img");
    img.src = urun.gorsel;
    img.alt = urun.ad;
    kart.append(img);

    const icerik = document.createElement("div");
    icerik.classList.add("urun-icerik");

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;

    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;

    const alt = document.createElement("div");
    alt.classList.add("urun-alt");

    const fiyat = document.createElement("span");
    fiyat.classList.add("urun-fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    const link = document.createElement("a");
    link.href = "menu.html";
    link.classList.add("btn");
    link.textContent = "Menüde gör";

    alt.append(fiyat, link);
    icerik.append(baslik, aciklama, alt);
    kart.append(icerik);
    oneCikanlarAlani.append(kart);
  }
}

oneCikanlariCiz();