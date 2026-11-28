const form = document.getElementById("kayitForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const adSoyad = document.getElementById("adSoyad").value;
    const email = document.getElementById("email").value;
    const sifre = document.getElementById("sifre").value;
    const sifreTekrar = document.getElementById("sifreTekrar").value;
    const kosullar = document.getElementById("kosullar").checked;

    const mesaj = document.getElementById("mesaj");

    if (adSoyad === "" || email === "" || sifre === "" || sifreTekrar === "") {
        mesaj.textContent = "Lütfen tüm alanları doldurun.";
        return;
    }
const emailKontrol = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailKontrol.test(email)) {
    mesaj.textContent = "Geçerli bir e-posta adresi girin.";
    return;
}

if (sifre.length < 8) {
    mesaj.textContent = "Şifre en az 8 karakter olmalıdır.";
    return;
}

if (sifre !== sifreTekrar) {
    mesaj.textContent = "Şifreler birbiriyle eşleşmiyor.";
    return;
}
    if (!kosullar) {
        mesaj.textContent = "Kullanım şartlarını kabul etmelisiniz.";
        return;
    }
    mesaj.textContent = "Kayıt başarılı! Hoş geldin " + adSoyad + "!";
    mesaj.style.display = "block";
    form.style.display = "none";
});