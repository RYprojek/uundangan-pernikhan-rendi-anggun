// ======================================
// NAMA TAMU DARI LINK
// ======================================

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
const guestName = document.getElementById("guestName");

if (guest && guestName) {
    guestName.textContent = guest;
}


// ======================================
// COVER SLIDESHOW
// ======================================

const coverSlides = document.querySelectorAll(".cover-slide");
let currentCover = 0;

function startCoverSlideshow() {
    if (coverSlides.length <= 1) return;

    setInterval(() => {
        coverSlides[currentCover].classList.remove("active");
        currentCover = (currentCover + 1) % coverSlides.length;
        coverSlides[currentCover].classList.add("active");
    }, 4000);
}

startCoverSlideshow();


// ======================================
// HERO SLIDESHOW (Ganti foto otomatis di hero)
// ======================================

const heroSlides = document.querySelectorAll(".hero-slide");
let currentHero = 0;

function startHeroSlideshow() {
    if (heroSlides.length <= 1) return;

    setInterval(() => {
        heroSlides[currentHero].classList.remove("active");
        currentHero = (currentHero + 1) % heroSlides.length;
        heroSlides[currentHero].classList.add("active");
    }, 4000);
}

startHeroSlideshow();


// ======================================
// BUKA UNDANGAN + ANIMASI FADE-OUT + MUSIK
// ======================================

function openInvitation() {
    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation");
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!cover || !invitation) return;

    // 1. Picu efek animasi fade-out pada cover
    cover.classList.add("fade-out");

    // 2. Tampilkan halaman utama undangan
    invitation.classList.remove("hidden");
    invitation.style.display = "block";

    // 3. Jeda 0.8 detik sebelum cover benar-benar disembunyikan
    setTimeout(() => {
        cover.style.display = "none";
    }, 800);

    // 4. Nyalakan tombol musik dan putar audionya
    if (musicBtn) {
        musicBtn.style.display = "flex";
    }

    if (music) {
        music.volume = 0.4;
        music.play()
            .then(() => {
                if (musicBtn) musicBtn.classList.add("playing");
            })
            .catch(error => {
                console.log("Musik gagal diputar:", error);
            });
    }

    // 5. Kembalikan posisi scroll ke paling atas
    window.scrollTo(0, 0);
}


// ======================================
// KONTROL TOMBOL MUSIK
// ======================================

function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!music || !musicBtn) return;

    if (music.paused) {
        music.play();
        musicBtn.classList.add("playing");
    } else {
        music.pause();
        musicBtn.classList.remove("playing");
    }
}


// ======================================
// UCAPAN DAN DOA RESTU
// ======================================

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyvjCGgzzyHFHeWi827sjG6oQ66vyE-j8R_Dctefc45ul0o5NZ4aUAIbnTWiLYDRnbRKg/exec";

const wishForm = document.getElementById("wishForm");
const wishName = document.getElementById("wishName");
const wishMessage = document.getElementById("wishMessage");
const wishContainer = document.getElementById("wishContainer");
const wishStatus = document.getElementById("wishStatus");
const wishButton = document.getElementById("wishButton");

function loadWishes() {
    if (!wishContainer) return;

    window.handleWishes = function(data) {
        wishContainer.replaceChildren();

        if (!data || data.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-wishes";
            empty.textContent = "Belum ada ucapan. Jadilah yang pertama!";
            wishContainer.appendChild(empty);
            return;
        }

        data.forEach(wish => {
            const card = document.createElement("div");
            card.className = "wish-card";

            const name = document.createElement("h4");
            name.textContent = wish.name;

            const message = document.createElement("p");
            message.textContent = wish.message;

            const date = document.createElement("small");
            date.textContent = wish.date;

            card.append(name, message, date);
            wishContainer.appendChild(card);
        });
    };

    const oldScript = document.getElementById("wishLoader");
    if (oldScript) oldScript.remove();

    const script = document.createElement("script");
    script.id = "wishLoader";
    script.src = GOOGLE_SCRIPT_URL + "?callback=handleWishes&t=" + Date.now();

    script.onerror = function() {
        wishContainer.textContent = "Ucapan belum bisa dimuat. Silakan coba lagi.";
    };

    document.body.appendChild(script);
}

if (wishForm && wishName && wishMessage && wishButton) {
    wishForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = wishName.value.trim();
        const message = wishMessage.value.trim();

        if (!name || !message) return;

        wishButton.disabled = true;
        wishStatus.textContent = "Mengirim ucapan...";

        let iframe = document.getElementById("wishFrame");
        if (!iframe) {
            iframe = document.createElement("iframe");
            iframe.name = "wishFrame";
            iframe.id = "wishFrame";
            iframe.style.display = "none";
            document.body.appendChild(iframe);
        }

        const sendForm = document.createElement("form");
        sendForm.method = "POST";
        sendForm.action = GOOGLE_SCRIPT_URL;
        sendForm.target = "wishFrame";

        const nameInput = document.createElement("input");
        nameInput.name = "name";
        nameInput.value = name;

        const messageInput = document.createElement("input");
        messageInput.name = "message";
        messageInput.value = message;

        sendForm.append(nameInput, messageInput);
        document.body.appendChild(sendForm);

        sendForm.submit();
        sendForm.remove();

        wishForm.reset();

        setTimeout(() => {
            loadWishes();
            wishButton.disabled = false;
            wishStatus.textContent = "Terima kasih! Periksa daftar ucapan di bawah.";
        }, 3000);
    });
}

loadWishes();


// ======================================
// SALIN REKENING & ALAMAT
// ======================================

function copyRekening(id) {
    const element = document.getElementById(id);
    if (!element) {
        alert("Nomor rekening tidak ditemukan!");
        return;
    }
    
    const nomor = element.innerText.trim();
    navigator.clipboard.writeText(nomor)
        .then(() => {
            alert("Nomor rekening berhasil disalin!");
        })
        .catch(() => {
            alert("Gagal menyalin nomor rekening.");
        });
}

function copyAlamat() {
    const alamat = document.getElementById("alamatHadiah").innerText.trim();
    navigator.clipboard.writeText(alamat)
        .then(() => {
            alert("Alamat pengiriman berhasil disalin!");
        })
        .catch(() => {
            alert("Gagal menyalin alamat.");
        });
}