import { veriyiOku, metinOku, metinKaydet } from "./depolama.js";

const TEMA_ANAHTARI = "kiyiKafeTema";
const SEPET_ANAHTARI = "kiyiKafeSepet";

export function sepetAdediniGuncelle() {
  const sepetAdediEl = document.getElementById("sepetAdedi");
  if (!sepetAdediEl) {
    return;
  }

  const sepet = veriyiOku(SEPET_ANAHTARI, []);
  let toplam = 0;
  for (let i = 0; i < sepet.length; i++) {
    toplam += sepet[i].adet;
  }
  sepetAdediEl.textContent = toplam;
}

export function ortakBaslat() {
  console.log("BPR103 Ödev 1 | Cemil Altunay | 260053015");

  const temaButonu = document.getElementById("temaButonu");
  const kayitliTema = metinOku(TEMA_ANAHTARI, "acik");

  if (kayitliTema === "koyu") {
    document.body.classList.add("koyu");
    if (temaButonu) {
      temaButonu.textContent = "Açık tema";
    }
  }

  if (temaButonu) {
    temaButonu.addEventListener("click", () => {
      const koyuMu = document.body.classList.toggle("koyu");
      temaButonu.textContent = koyuMu ? "Açık tema" : "Koyu tema";
      metinKaydet(TEMA_ANAHTARI, koyuMu ? "koyu" : "acik");
    });
  }

  const menuButonu = document.getElementById("menuButonu");
  const gezinme = document.getElementById("gezinme");

  if (menuButonu && gezinme) {
    menuButonu.addEventListener("click", () => {
      const acikMi = gezinme.classList.toggle("acik");
      menuButonu.setAttribute("aria-expanded", String(acikMi));
    });
  }

  sepetAdediniGuncelle();
}