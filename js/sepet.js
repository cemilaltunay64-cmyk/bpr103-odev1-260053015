export function sepeteEkle(sepet, urunId) {
  const varOlan = sepet.find((item) => item.id === urunId);

  if (!varOlan) {
    return [...sepet, { id: urunId, adet: 1 }];
  }

  if (varOlan.adet >= 10) {
    return sepet;
  }

  return sepet.map((item) => {
    if (item.id === urunId) {
      return { ...item, adet: item.adet + 1 };
    }
    return item;
  });
}

export function adetArtir(sepet, urunId) {
  const urun = sepet.find((item) => item.id === urunId);
  if (!urun || urun.adet >= 10) {
    return sepet;
  }

  return sepet.map((item) => {
    if (item.id === urunId) {
      return { ...item, adet: item.adet + 1 };
    }
    return item;
  });
}

export function adetAzalt(sepet, urunId) {
  const urun = sepet.find((item) => item.id === urunId);
  if (!urun) {
    return sepet;
  }

  if (urun.adet === 1) {
    return sepet.filter((item) => item.id !== urunId);
  }

  return sepet.map((item) => {
    if (item.id === urunId) {
      return { ...item, adet: item.adet - 1 };
    }
    return item;
  });
}

export function urunuCikar(sepet, urunId) {
  return sepet.filter((item) => item.id !== urunId);
}

export function sepetToplami(sepet, menu) {
  let adet = 0;
  let tutar = 0;

  for (let i = 0; i < sepet.length; i++) {
    const satir = sepet[i];
    const urun = menu.find((u) => u.id === satir.id);
    if (urun) {
      adet += satir.adet;
      tutar += urun.fiyat * satir.adet;
    }
  }

  return { adet, tutar };
}