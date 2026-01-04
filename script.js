/* =========================================
   ⚙️ CONFIGURATION (EDIT BAGIAN INI)
   ========================================= */
const CONFIG = {
    // 1. Tanggal Ulang Tahun (Format: YYYY-MM-DDTHH:MM:SS)
    // Contoh: 25 Desember 2024 jam 12 malam pas
    targetDate: "2026-01-19T00:00:00", 

    // 2. Pertanyaan & Jawaban Teka-Teki
    // Tips: Gunakan jawaban satu kata agar mudah ditebak
    riddleQuestion: "date kita pertama kali ke mana?",
    riddleAnswer: "sibayak", // HARUS HURUF KECIL SEMUA (biar tidak error caps lock)

    // 3. Nomor WA Kamu (Format Internasional tanpa '+', contoh: 62812...)
    whatsappNumber: "6285157566252",

    // 4. Isi Surat Cinta (Gunakan \n untuk baris baru)
    loveLetter: "Hai Sayang... Selamat Ulang Tahun! 🎉\n\nTerima kasih sudah berhasil membuka gembok hati ini. Aku seneng banget bisa ngerayain hari ini bareng kamu walaupun lewat digital dulu.\n\nSemoga kamu suka sama web sederhana ini. Aku harap di umur yang baru ini kamu makin bahagia, sehat selalu, dan makin sayang sama aku.\n\nLove you to the moon and back! ❤️"
};

/* =========================================
   🧠 LOGIC CODE (JANGAN DIUBAH DI BAWAH INI)
   ========================================= */

// --- 1. SYSTEM COUNTDOWN (Untuk index.html) ---
function initCountdown() {
    const target = new Date(CONFIG.targetDate).getTime();
    const timerElement = document.querySelector('.timer-grid');
    const waitText = document.getElementById('waitText');
    const btnUnlock = document.getElementById('btnUnlock');

    // Jika elemen tidak ada (bukan di halaman index), stop fungsi
    if (!timerElement) return;

    const timer = setInterval(() => {
        const now = new Date().getTime();
        const diff = target - now;

        // Jika Waktu Habis
        if (diff < 0) {
            clearInterval(timer);
            // Sembunyikan timer, tampilkan tombol
            timerElement.style.display = 'none';
            if(waitText) waitText.style.display = 'none';
            if(btnUnlock) btnUnlock.classList.remove('hidden');
            
            // Ubah Judul
            const title = document.querySelector('h1');
            if(title) {
                title.innerText = "It's Time!";
                title.style.fontSize = "4rem";
            }
            return;
        }

        // Hitung Waktu
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        // Render ke HTML
        if(document.getElementById('d')) {
            document.getElementById('d').innerText = d;
            document.getElementById('h').innerText = h < 10 ? '0'+h : h;
            document.getElementById('m').innerText = m < 10 ? '0'+m : m;
            document.getElementById('s').innerText = s < 10 ? '0'+s : s;
        }
    }, 1000);
}

// --- 2. SYSTEM PUZZLE (Untuk puzzle.html) ---
function loadRiddle() {
    // Tampilkan pertanyaan dari Config
    const questionEl = document.getElementById('riddleQuestion');
    if(questionEl) {
        questionEl.innerText = CONFIG.riddleQuestion;
    }
}

function checkAnswer() {
    const input = document.getElementById('answerInput');
    const errorMsg = document.getElementById('errorMsg');
    
    if(!input) return;

    // Ambil jawaban user, ubah ke huruf kecil, hapus spasi depan/belakang
    const userAnswer = input.value.toLowerCase().trim();
    
    if (userAnswer === CONFIG.riddleAnswer.toLowerCase()) {
        // JIKA BENAR
        input.style.borderColor = "#2ed573"; // Hijau
        input.style.color = "#2ed573";
        // Redirect ke halaman utama
        window.location.href = "main.html"; 
    } else {
        // JIKA SALAH
        input.classList.add('shake'); // Tambah kelas animasi getar
        errorMsg.style.display = "block"; // Munculkan pesan error
        input.value = ""; // Kosongkan input
        input.placeholder = "Salah, coba lagi sayang...";
        
        // Hapus kelas shake setelah 500ms biar bisa getar lagi kalau salah lagi
        setTimeout(() => {
            input.classList.remove('shake');
        }, 500);
    }
}

// --- 3. MAIN PAGE SYSTEM (Untuk main.html) ---
function initMainPage() {
    // Jalankan fungsi-fungsi pendukung
    startConfetti();
    typeWriter();
    renderGallery(40); // Generate 20 slot foto
}

// Efek Mengetik Surat
function typeWriter() {
    const text = CONFIG.loveLetter;
    const elem = document.getElementById('typingText');
    if(!elem) return;
    
    let i = 0;
    elem.innerHTML = "";
    
    function type() {
        if (i < text.length) {
            // Jika ketemu \n ganti jadi <br> agar turun baris
            if (text.charAt(i) === '\n') {
                elem.innerHTML += '<br>';
            } else {
                elem.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(type, 50); // Kecepatan mengetik (ms)
        }
    }
    type();
}

// Generate Galeri Foto
function renderGallery(count) {
    const container = document.getElementById('galleryContainer');
    if(!container) return;

    for(let i=1; i<=count; i++) {
        // --- PENTING: LOGIKA FOTO ---
        // Ganti baris di bawah ini menjadi: `assets/foto${i}.jpg` jika foto sudah siap
        // Saat ini pakai placeholder dulu biar tidak broken image
        const src = `assets/foto${i}.jpeg`; 
        // const src = `assets/foto${i}.jpg`; // Gunakan ini nanti
        
        const div = document.createElement('div');
        div.className = 'gallery-item';
        
        // Membuat rotasi acak antara -5 derajat sampai 5 derajat
        // Agar terlihat seperti tumpukan foto polaroid asli
        const randomRotation = Math.floor(Math.random() * 10) - 5; 
        
        div.innerHTML = `
            <img src="${src}" 
                 alt="Kenangan ${i}" 
                 style="transform: rotate(${randomRotation}deg);" 
                 loading="lazy">
        `;
        container.appendChild(div);
    }
}

// Fitur Musik Player
const musicBtn = document.getElementById('musicBtn');
const audio = document.getElementById('bgMusic');

if(musicBtn && audio) {
    musicBtn.addEventListener('click', () => {
        if(audio.paused) {
            audio.play();
            musicBtn.innerText = "⏸ Pause Lagu";
        } else {
            audio.pause();
            musicBtn.innerText = "🎵 Putar Lagu";
        }
    });
}

// Fitur Confetti (Pesta Kertas)
function startConfetti() {
    // Cek apakah library confetti sudah load
    if(typeof confetti !== 'undefined') {
        const duration = 3000; // 3 detik
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff7eb3', '#ff758c', '#ffffff'] // Warna Pink & Putih
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff7eb3', '#ff758c', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
}

// Fitur Kirim WA
function kirimWA() {
    const text = "Sayang, aku udah berhasil buka webnya! Makasih ya surprisenya, I Love You! ❤️";
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}