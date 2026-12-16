export function ozetCiz(ozetAlani, urunler) {
  if (urunler.length === 0) {
    ozetAlani.textContent = "0 ürün gösteriliyor";
    return;
  }

  let enUygun = urunler[0];
  for (let i = 1; i < urunler.length; i++) {
    if (urunler[i].fiyat < enUygun.fiyat) {
      enUygun = urunler[i];
    }
  }

  ozetAlani.textContent = `${urunler.length} ürün gösteriliyor — En uygun: ${enUygun.ad} (${enUygun.fiyat} TL)`;
}

export function menuyuCiz(listeAlani, urunler) {
  listeAlani.textContent = "";

  if (urunler.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.classList.add("bos-durum");
    bosMesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
    listeAlani.append(bosMesaj);
    return;
  }

  for (let i = 0; i < urunler.length; i++) {
    const urun = urunler[i];

    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    if (urun.yeni) {
      const yeniEtiket = document.createElement("span");
      yeniEtiket.classList.add("etiket-yeni");
      yeniEtiket.textContent = "Yeni";
      kart.append(yeniEtiket);
    }

    const img = document.createElement("img");
    img.src = urun.gorsel;
    img.alt = urun.ad;
    kart.append(img);

    const icerik = document.createElement("div");
    icerik.classList.add("urun-icerik");

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;
    icerik.append(baslik);

    if (urun.vejetaryen) {
      const vejEtiket = document.createElement("span");
      vejEtiket.classList.add("etiket-vejetaryen");
      vejEtiket.textContent = "Vejetaryen";
      icerik.append(vejEtiket);
    }

    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;
    icerik.append(aciklama);

    const alt = document.createElement("div");
    alt.classList.add("urun-alt");

    const fiyat = document.createElement("span");
    fiyat.classList.add("urun-fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    const ekleBtn = document.createElement("button");
    ekleBtn.type = "button";
    ekleBtn.classList.add("btn", "sepete-ekle-btn");
    ekleBtn.dataset.id = urun.id;
    ekleBtn.textContent = "Sepete ekle";

    alt.append(fiyat, ekleBtn);
    icerik.append(alt);
    kart.append(icerik);
    listeAlani.append(kart);
  }
}

export function sepetiCiz(sepetAlani, toplamAlani, sepet, menu, toplam) {
  sepetAlani.textContent = "";

  if (sepet.length === 0) {
    const bos = document.createElement("p");
    bos.classList.add("sepet-bos");
    bos.textContent = "Sepetiniz boş.";
    sepetAlani.append(bos);
    toplamAlani.textContent = "Toplam: 0 ürün — 0 TL";
    return;
  }

  for (let i = 0; i < sepet.length; i++) {
    const satir = sepet[i];
    const urun = menu.find((u) => u.id === satir.id);
    if (!urun) continue;

    const li = document.createElement("li");
    li.classList.add("sepet-satir");

    const bilgi = document.createElement("div");
    bilgi.classList.add("sepet-bilgi");

    const ad = document.createElement("span");
    ad.classList.add("sepet-ad");
    ad.textContent = urun.ad;

    const tutar = document.createElement("span");
    tutar.classList.add("sepet-tutar");
    tutar.textContent = `${urun.fiyat * satir.adet} TL`;

    bilgi.append(ad, tutar);

    const kontroller = document.createElement("div");
    kontroller.classList.add("sepet-kontroller");

    const azaltBtn = document.createElement("button");
    azaltBtn.type = "button";
    azaltBtn.classList.add("adet-btn", "azalt-btn");
    azaltBtn.dataset.id = urun.id;
    azaltBtn.textContent = "-";

    const adetYazi = document.createElement("span");
    adetYazi.classList.add("sepet-adet");
    adetYazi.textContent = satir.adet;

    const artirBtn = document.createElement("button");
    artirBtn.type = "button";
    artirBtn.classList.add("adet-btn", "artir-btn");
    artirBtn.dataset.id = urun.id;
    artirBtn.textContent = "+";

    const cikarBtn = document.createElement("button");
    cikarBtn.type = "button";
    cikarBtn.classList.add("cikar-btn");
    cikarBtn.dataset.id = urun.id;
    cikarBtn.textContent = "Çıkar";

    kontroller.append(azaltBtn, adetYazi, artirBtn, cikarBtn);
    li.append(bilgi, kontroller);
    sepetAlani.append(li);
  }

  toplamAlani.textContent = `Toplam: ${toplam.adet} ürün — ${toplam.tutar} TL`;
}