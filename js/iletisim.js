import { ortakBaslat } from "./ortak.js";

ortakBaslat();

const form = document.getElementById("iletisimFormu");
const adInput = document.getElementById("adSoyad");
const epostaInput = document.getElementById("eposta");
const mesajInput = document.getElementById("mesaj");

const adHata = document.getElementById("adHata");
const epostaHata = document.getElementById("epostaHata");
const mesajHata = document.getElementById("mesajHata");
const formSonuc = document.getElementById("formSonuc");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    adHata.textContent = "";
    epostaHata.textContent = "";
    mesajHata.textContent = "";
    formSonuc.textContent = "";

    let gecerli = true;

    if (adInput.value.trim().length < 3) {
      adHata.textContent = "Lütfen en az 3 karakterlik bir ad soyad girin.";
      gecerli = false;
    }

    const epostaDeger = epostaInput.value.trim();
    if (!epostaDeger.includes("@") || !epostaDeger.includes(".")) {
      epostaHata.textContent = "Lütfen geçerli bir e-posta adresi girin.";
      gecerli = false;
    }

    if (mesajInput.value.trim().length < 10) {
      mesajHata.textContent = "Mesajınız en az 10 karakter olmalıdır.";
      gecerli = false;
    }

    if (gecerli) {
      formSonuc.textContent = "Mesajınız başarıyla alındı. En kısa sürede dönüş yapacağız.";
      form.reset();
    }
  });
}