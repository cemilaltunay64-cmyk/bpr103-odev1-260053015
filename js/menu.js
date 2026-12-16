import { ortakBaslat, sepetAdediniGuncelle } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { veriyiOku, veriyiKaydet, metinOku, metinKaydet } from "./depolama.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar, sepetToplami } from "./sepet.js";
import { ozetCiz, menuyuCiz, sepetiCiz } from "./menuEkrani.js";

ortakBaslat();

const SEPET_ANAHTARI = "kiyiKafeSepet";
const KATEGORI_ANAHTARI = "kiyiKafeKategori";

const kategoriButonlari = document.querySelectorAll(".filtre-btn[data-kategori]");
const vejetaryenBtn = document.getElementById("vejetaryen-btn");
const aramaInput = document.getElementById("menu-arama");
const ozetAlani = document.getElementById("ozet-satiri");
const urunListesi = document.getElementById("urun-listesi");
const sepetListesi = document.getElementById("sepet-listesi");
const sepetUyari = document.getElementById("sepet-uyari");
const sepetToplamAlani = document.getElementById("sepet-toplam");
const sepetBosaltBtn = document.getElementById("sepet-bosalt-btn");

let sepet = veriyiOku(SEPET_ANAHTARI, []);
let seciliKategori = metinOku(KATEGORI_ANAHTARI, "tumu");
let sadeceVejetaryen = false;
let aramaMetni = "";

function filtreliUrunleriGetir() {
  const aranan = aramaMetni.trim().toLocaleLowerCase("tr");

  return menu.filter((urun) => {
    const kategoriUygun = seciliKategori === "tumu" || urun.kategori === seciliKategori;
    const vejUygun = !sadeceVejetaryen || urun.vejetaryen;
    const adUygun = urun.ad.toLocaleLowerCase("tr").includes(aranan);
    const aciklamaUygun = urun.aciklama.toLocaleLowerCase("tr").includes(aranan);
    const aramaUygun = aranan === "" || adUygun || aciklamaUygun;

    return kategoriUygun && vejUygun && aramaUygun;
  });
}

function ekraniGuncelle() {
  const filtrelenmis = filtreliUrunleriGetir();
  ozetCiz(ozetAlani, filtrelenmis);
  menuyuCiz(urunListesi, filtrelenmis);
}

function sepetEkraniGuncelle() {
  const toplam = sepetToplami(sepet, menu);
  sepetiCiz(sepetListesi, sepetToplamAlani, sepet, menu, toplam);
  sepetAdediniGuncelle();
}

function kategoriButonlariniGuncelle() {
  for (let i = 0; i < kategoriButonlari.length; i++) {
    const btn = kategoriButonlari[i];
    if (btn.dataset.kategori === seciliKategori) {
      btn.classList.add("secili");
    } else {
      btn.classList.remove("secili");
    }
  }
}

for (let i = 0; i < kategoriButonlari.length; i++) {
  kategoriButonlari[i].addEventListener("click", (e) => {
    seciliKategori = e.currentTarget.dataset.kategori;
    metinKaydet(KATEGORI_ANAHTARI, seciliKategori);
    kategoriButonlariniGuncelle();
    ekraniGuncelle();
  });
}

vejetaryenBtn.addEventListener("click", () => {
  sadeceVejetaryen = !sadeceVejetaryen;
  vejetaryenBtn.classList.toggle("secili", sadeceVejetaryen);
  ekraniGuncelle();
});

aramaInput.addEventListener("input", () => {
  aramaMetni = aramaInput.value;
  ekraniGuncelle();
});

urunListesi.addEventListener("click", (e) => {
  const btn = e.target.closest(".sepete-ekle-btn");
  if (!btn) return;

  const urunId = Number(btn.dataset.id);
  const yeniSepet = sepeteEkle(sepet, urunId);

  if (yeniSepet === sepet) {
    sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
    return;
  }

  sepetUyari.textContent = "";
  sepet = yeniSepet;
  veriyiKaydet(SEPET_ANAHTARI, sepet);
  sepetEkraniGuncelle();
});

sepetListesi.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const urunId = Number(btn.dataset.id);

  if (btn.classList.contains("artir-btn")) {
    const yeniSepet = adetArtir(sepet, urunId);
    if (yeniSepet === sepet) {
      sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
      return;
    }
    sepetUyari.textContent = "";
    sepet = yeniSepet;
  } else if (btn.classList.contains("azalt-btn")) {
    sepetUyari.textContent = "";
    sepet = adetAzalt(sepet, urunId);
  } else if (btn.classList.contains("cikar-btn")) {
    sepetUyari.textContent = "";
    sepet = urunuCikar(sepet, urunId);
  }

  veriyiKaydet(SEPET_ANAHTARI, sepet);
  sepetEkraniGuncelle();
});

sepetBosaltBtn.addEventListener("click", () => {
  sepetUyari.textContent = "";
  sepet = [];
  veriyiKaydet(SEPET_ANAHTARI, sepet);
  sepetEkraniGuncelle();
});

kategoriButonlariniGuncelle();
ekraniGuncelle();
sepetEkraniGuncelle();