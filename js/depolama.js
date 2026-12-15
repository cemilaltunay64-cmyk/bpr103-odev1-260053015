export function veriyiOku(anahtar, varsayilanDeger) {
  const kayit = localStorage.getItem(anahtar);
  if (kayit === null) {
    return varsayilanDeger;
  }
  return JSON.parse(kayit);
}

export function veriyiKaydet(anahtar, deger) {
  localStorage.setItem(anahtar, JSON.stringify(deger));
}

export function metinOku(anahtar, varsayilanDeger) {
  const kayit = localStorage.getItem(anahtar);
  if (kayit === null) {
    return varsayilanDeger;
  }
  return kayit;
}

export function metinKaydet(anahtar, deger) {
  localStorage.setItem(anahtar, deger);
}