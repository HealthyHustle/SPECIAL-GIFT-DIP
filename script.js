// script.js - Premium Interactive Gift Web App

// ==== Member Data ====
const facilitators = ["Bunay", "Binay"];
const programMembers = [
    "Bli Gung", "Mang Zae", "Mang Jaka", "Ajoo", "Oppa",
    "Caka", "Sengkaka", "Kanda", "Pa Dok Gissan", "Tenri",
    "Adiratri", "Eonni", "Utiiiwww", "Kawe", "Pitriani"
];

// ==== Unsplash Premium Memory Photos ====
// Urutan galeri ini mengikuti urutan nama yang telah ditentukan:
// 2 foto pertama dikhususkan untuk Bunay dan Binay sebagai fasilitator.
// 15 foto berikutnya untuk seluruh anggota program.
// Setiap foto memiliki url dan caption yang mudah diganti di bawah ini.
const galleryImages = [
    {
        owner: "Bunay",
        role: "Fasilitator",
        image: "bunay.jpg",
        caption: "Fasilitator luar biasa yang membimbing kami dengan penuh kesabaran."
    },
    {
        owner: "Binay",
        role: "Fasilitator",
        image: "binay.jpg",
        caption: "Fasilitator hebat yang selalu memberikan energi positif di setiap sesi."
    },
    {
        owner: "Bli Gung",
        role: "Anggota",
        image: "mangzae.jpg",
        caption: "Kebersamaan hangat dan tawa yang mewarnai hari."
    },
    {
        owner: "Mang Zae",
        role: "Anggota",
        image: "bligung.jpg",
        caption: "Diskusi seru dan ide-ide cemerlang di balik layar."
    },
    {
        owner: "Mang Jaka",
        role: "Anggota",
        image: "utiiiwww.jpg",
        caption: "Momen kebersamaan tak ternilai yang akan selalu dikenang."
    },
    {
        owner: "Ajoo",
        role: "Anggota",
        image: "ajoo.jpg",
        caption: "Saling berbagi cerita dan mendengarkan dengan hati."
    },
    {
        owner: "Oppa",
        role: "Anggota",
        image: "sengkaka.jpg",
        caption: "Langkah pertama merajut mimpi bersama keluarga podcast."
    },
    {
        owner: "Caka",
        role: "Anggota",
        image: "mangjaka.jpg",
        caption: "Persahabatan yang tumbuh kuat melampaui jarak."
    },
    {
        owner: "Sengkaka",
        role: "Anggota",
        image: "kanda.jpg",
        caption: "Menemukan kehangatan di setiap pertemuan virtual."
    },
    {
        owner: "Kanda",
        role: "Anggota",
        image: "adiratri.jpg",
        caption: "Setiap episode podcast adalah lembaran cerita baru."
    },
    {
        owner: "Pa Dok Gissan",
        role: "Anggota",
        image: "pitrani.jpg",
        caption: "Saling mendukung dan belajar bersama tanpa batas."
    },
    {
        owner: "Tenri",
        role: "Anggota",
        image: "kawe.jpg",
        caption: "Inspirasi yang mengalir dalam setiap obrolan hangat."
    },
    {
        owner: "Adiratri",
        role: "Anggota",
        image: "eonni.jpg",
        caption: "Momen berharga yang terekam indah di dalam memori."
    },
    {
        owner: "Eonni",
        role: "Anggota",
        image: "padokgissan.jpg",
        caption: "Mimpi-mimpi besar yang kita pupuk bersama-sama."
    },
    {
        owner: "Utiiiwww",
        role: "Anggota",
        image: "caka.jpg",
        caption: "Terima kasih untuk senyuman yang selalu menghibur."
    },
    {
        owner: "Kawe",
        role: "Anggota",
        image: "oppa.jpg",
        caption: "Tawa ceria yang membuat lelah menjadi tak terasa."
    },
    {
        owner: "Pitriani",
        role: "Anggota",
        image: "tenri.jpg",
        caption: "Penutup kisah manis perjalanan Batch 20."
    }
];

// ==== Slide Management ====
let activeSlideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
            triggerSlideAction(index);
        } else {
            slide.classList.remove('active');
        }
    });
    activeSlideIndex = index;
}

function nextSlide() {
    if (!isAudioInitialized) {
        initializeAudio();
    }
    if (activeSlideIndex < slides.length - 1) {
        showSlide(activeSlideIndex + 1);
    }
}

function prevSlide() {
    if (activeSlideIndex > 0) {
        // If coming back from end, reset audio fade
        if (activeSlideIndex === 5) {
            resetAudioVolume();
        }
        showSlide(activeSlideIndex - 1);
    }
}

// ==== Slide Specific Action Triggers ====
let typingInterval = null;
let farewellTimeoutList = [];

function triggerSlideAction(index) {
    // Clear any active timers/sequences
    if (typingInterval) clearInterval(typingInterval);
    farewellTimeoutList.forEach(t => clearTimeout(t));
    farewellTimeoutList = [];

    // Initialize slide actions
    switch (index) {
        case 0:
            // Opening slide
            break;
        case 1:
            // Typing Appreciation
            startTypingEffect();
            break;
        case 2:
            // Staggered Family Name Reveal
            renderFamilyNames();
            break;
        case 3:
            // Gallery
            renderGalleryGrid();
            break;
        case 4:
            // Farewell Sequence
            startFarewellNames();
            break;
        case 5:
            // Credits Fade Out & Music Fade Out
            startCreditsMusicFade();
            break;
    }
}

// ==== Slide 2: Typing Effect ====
const appreciationText = `Rasanya baru kemarin kita saling menyapa untuk pertama kalinya. Tidak ada yang menyangka bahwa tiga bulan yang terasa singkat ini mampu meninggalkan begitu banyak cerita di hati.

Terima kasih untuk setiap tawa yang pernah kita bagi, setiap diskusi yang kadang melelahkan, setiap dukungan yang datang di saat dibutuhkan, dan setiap kenangan yang tanpa sadar menjadi bagian dari perjalanan hidup.

Podcast ini mungkin hanya sebuah program. Namun orang-orang di dalamnya membuat semuanya terasa jauh lebih berarti. Kalian bukan sekadar rekan satu tim, tetapi keluarga yang tumbuh bersama melalui proses, tantangan, dan mimpi yang sama.

Suatu hari nanti mungkin kita akan sibuk dengan jalan masing-masing. Grup yang dulu ramai perlahan menjadi sepi. Pertemuan yang dulu sering terjadi hanya akan menjadi kenangan yang tersimpan di galeri dan ingatan.

Namun semoga ketika kita melihat kembali perjalanan ini, kita bisa tersenyum dan berkata bahwa kita pernah berada di tempat yang tepat, bersama orang-orang yang luar biasa.

Terima kasih telah menjadi bagian dari cerita ini.

Terima kasih telah hadir.

Terima kasih karena pernah ada.

Dan jika suatu saat waktu mempertemukan kita kembali, semoga kita masih bisa mengenang semua cerita ini dengan senyum yang sama.

Dari sekian banyak hal yang akan terlupakan, semoga kebersamaan kita menjadi salah satu yang tetap tinggal.`;

function startTypingEffect() {
    const textEl = document.getElementById('typing-text');
    textEl.textContent = '';
    let index = 0;

    // Smooth scrolling wrapper for long texts on mobile
    const panel = textEl.closest('.text-panel');
    if (panel) panel.scrollTop = 0;

    typingInterval = setInterval(() => {
        if (index < appreciationText.length) {
            textEl.textContent += appreciationText.charAt(index);
            index++;

            // Auto scroll to bottom while typing on smaller screens
            if (panel && index % 10 === 0) {
                panel.scrollTop = panel.scrollHeight;
            }
        } else {
            clearInterval(typingInterval);
        }
    }, 28); // Adjusted typing speed for elegant emotional flow
}

// ==== Slide 3: Staggered Name Reveal ====
function renderFamilyNames() {
    const container = document.getElementById('family-list-scroll-content');
    container.innerHTML = '';

    // 1. Create Facilitator Group
    const fasiTitle = document.createElement('h3');
    fasiTitle.className = 'fasi-group-title';
    fasiTitle.textContent = 'Fasilitator Program';
    container.appendChild(fasiTitle);

    // Add additional quote texts
    const fasiSubtitle = document.createElement('div');
    fasiSubtitle.className = 'section-subtitle-fasi';
    fasiSubtitle.innerHTML = `
        <p>"Di balik setiap perjalanan yang luar biasa, selalu ada sosok yang membimbing dengan tulus."</p>
        <p><span>Bunay dan Binay, terima kasih telah menjadi fasilitator, mentor, dan keluarga bagi kami selama perjalanan ini.</span></p>
    `;
    container.appendChild(fasiSubtitle);

    const fasiGrid = document.createElement('div');
    fasiGrid.className = 'facilitators-grid';
    container.appendChild(fasiGrid);

    // 2. Create Members Group
    const membersTitle = document.createElement('h3');
    membersTitle.className = 'members-group-title';
    membersTitle.textContent = 'Anggota Program';
    container.appendChild(membersTitle);

    const membersGrid = document.createElement('div');
    membersGrid.className = 'family-grid';
    container.appendChild(membersGrid);

    // Create elements to animate in sequence
    const animElements = [];

    // Add facilitators to grid and anim list
    facilitators.forEach((name) => {
        const item = document.createElement('div');
        item.className = 'family-item facilitator-item';

        const badge = document.createElement('span');
        badge.className = 'facilitator-badge';
        badge.textContent = 'Fasilitator';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'facilitator-name';
        nameSpan.textContent = name;

        item.appendChild(badge);
        item.appendChild(nameSpan);
        fasiGrid.appendChild(item);
        animElements.push(item);
    });

    // Add members to grid and anim list
    programMembers.forEach((name) => {
        const item = document.createElement('div');
        item.className = 'family-item';
        item.textContent = name;
        membersGrid.appendChild(item);
        animElements.push(item);
    });

    // Staggered reveal for all elements in order (facilitators first, then members)
    animElements.forEach((item, index) => {
        const t = setTimeout(() => {
            item.classList.add('active-glow');
        }, index * 180);
        farewellTimeoutList.push(t);
    });
}

// ==== Slide 4: Elegant Image Placeholder Generator ====
function getElegantPlaceholder(name, role) {
    const isFasi = role === "Fasilitator";
    const primaryColor = isFasi ? "#d4af37" : "#a6b1c2";
    const bgGradientStart = "#0c1b33";
    const bgGradientEnd = "#020813";
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="bg-${initials}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${bgGradientStart}"/>
                <stop offset="100%" stop-color="${bgGradientEnd}"/>
            </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#bg-${initials})"/>
        <rect x="4" y="4" width="92" height="92" rx="6" fill="none" stroke="${primaryColor}" stroke-width="0.75" stroke-dasharray="2 2" opacity="0.6"/>
        <circle cx="50" cy="50" r="30" fill="none" stroke="${primaryColor}" stroke-width="0.25" opacity="0.15"/>
        <circle cx="50" cy="50" r="20" fill="none" stroke="${primaryColor}" stroke-width="0.25" opacity="0.2"/>
        <path d="M42 35h16a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H42a2 2 0 0 1-2-2V37a2 2 0 0 1 2-2zm0 18h16l-4.5-6-3.5 4.5-2.5-3-5.5 4.5z" fill="${primaryColor}" opacity="0.25"/>
        <text x="50" y="52" font-family="'Cinzel', 'Playfair Display', serif" font-size="14" fill="${primaryColor}" text-anchor="middle" font-weight="bold" letter-spacing="1">${initials}</text>
        <text x="50" y="70" font-family="'Montserrat', sans-serif" font-size="5" fill="#ffffff" text-anchor="middle" opacity="0.6" font-weight="500" letter-spacing="0.5">${name.toUpperCase()}</text>
        <text x="50" y="78" font-family="'Montserrat', sans-serif" font-size="4" fill="${primaryColor}" text-anchor="middle" opacity="0.8" font-weight="600" letter-spacing="1">${role.toUpperCase()}</text>
    </svg>`;

    return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
}

// ==== Slide 4: Gallery Grid Generation ====
function renderGalleryGrid() {
    const grid = document.getElementById('gallery-grid-pics');
    grid.innerHTML = '';

    galleryImages.forEach((img, i) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'gallery-item-wrapper';

        const image = document.createElement('img');
        const localSrc = `images/${img.image}`;
        image.src = localSrc;
        image.alt = `Memory for ${img.owner}`;
        image.loading = "lazy";

        let activeSrc = localSrc;

        image.onerror = () => {
            const fallback = getElegantPlaceholder(img.owner, img.role);
            image.src = fallback;
            activeSrc = fallback;
        };

        const desc = document.createElement('div');
        desc.className = 'gallery-desc';
        if (img.role === "Fasilitator") {
            desc.textContent = `${img.owner} (Fasilitator)`;
        } else {
            desc.textContent = img.owner;
        }

        wrapper.appendChild(image);
        wrapper.appendChild(desc);
        grid.appendChild(wrapper);

        // Modal zoom on click
        wrapper.addEventListener('click', () => {
            const displayOwnerName = img.role === "Fasilitator" ? `${img.owner} (Fasilitator)` : img.owner;
            openModal(activeSrc, displayOwnerName, img.caption);
        });

        // Stagger load view animation
        const t = setTimeout(() => {
            wrapper.classList.add('loaded');
        }, i * 65);
        farewellTimeoutList.push(t);
    });
}

// ==== Slide 4: Photo Modal Handler ====
function openModal(url, owner, caption) {
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const modalOwner = document.getElementById('modal-owner');
    const modalCap = document.getElementById('modal-caption');

    modalImg.src = url;
    modalOwner.textContent = owner;
    modalCap.textContent = caption;

    // Reset animation classes to re-trigger
    modalOwner.classList.remove('animate-reveal');
    modalCap.classList.remove('animate-reveal');

    modal.style.display = "flex";

    // Staggered text entrance animation
    setTimeout(() => {
        modalOwner.classList.add('animate-reveal');
        modalCap.classList.add('animate-reveal');
    }, 50);
}

function closeModal() {
    document.getElementById('gallery-modal').style.display = "none";
}

// ==== Slide 5: Farewell Staggered Sequence ====
function startFarewellNames() {
    const display = document.getElementById('farewell-name-display');
    const msgDisplay = document.getElementById('farewell-message-display');
    const outro = document.querySelector('.farewell-outro');
    const spotlight = document.querySelector('.spotlight');

    display.textContent = '';
    display.innerHTML = '';
    display.classList.remove('active', 'facilitator-active-text');
    msgDisplay.textContent = '';
    msgDisplay.classList.remove('active');
    msgDisplay.style.display = 'none';
    outro.classList.remove('visible');
    spotlight.classList.remove('facilitator-active');

    // Create steps queue
    const steps = [];

    // Step 1: Bunay
    steps.push({
        type: 'facilitator',
        name: 'Bunay',
        duration: 2000
    });

    // Step 2: Binay
    steps.push({
        type: 'facilitator',
        name: 'Binay',
        duration: 2000
    });

    // Step 3: Thank you message
    steps.push({
        type: 'message',
        text: 'Terima kasih kepada Bunay dan Binay yang telah membimbing perjalanan ini dengan penuh kesabaran dan ketulusan.',
        duration: 4500
    });

    // Step 4: Members one by one
    programMembers.forEach(member => {
        steps.push({
            type: 'member',
            name: member,
            duration: 1300
        });
    });

    let currentStepIdx = 0;

    function runNextStep() {
        if (currentStepIdx < steps.length) {
            const step = steps[currentStepIdx];

            if (step.type === 'facilitator') {
                // Hide message if visible
                msgDisplay.classList.remove('active');
                msgDisplay.style.display = 'none';

                // Show name with facilitator tag & spotlight
                display.innerHTML = `
                    <span class="fw-role">Fasilitator</span>
                    <span class="fw-name">${step.name}</span>
                `;
                display.classList.add('active', 'facilitator-active-text');
                spotlight.classList.add('facilitator-active');

                const tOut = setTimeout(() => {
                    display.classList.remove('active');
                    currentStepIdx++;

                    const tNext = setTimeout(runNextStep, 400);
                    farewellTimeoutList.push(tNext);
                }, step.duration);
                farewellTimeoutList.push(tOut);

            } else if (step.type === 'message') {
                // Hide name & spotlight
                display.classList.remove('active', 'facilitator-active-text');
                spotlight.classList.remove('facilitator-active');

                // Show thank you text
                const tWait = setTimeout(() => {
                    display.innerHTML = '';
                    msgDisplay.style.display = 'block';
                    // force browser reflow
                    msgDisplay.offsetHeight;
                    msgDisplay.textContent = step.text;
                    msgDisplay.classList.add('active');

                    const tOut = setTimeout(() => {
                        msgDisplay.classList.remove('active');
                        currentStepIdx++;

                        const tNext = setTimeout(runNextStep, 500);
                        farewellTimeoutList.push(tNext);
                    }, step.duration);
                    farewellTimeoutList.push(tOut);
                }, 300);
                farewellTimeoutList.push(tWait);

            } else if (step.type === 'member') {
                // Hide message if visible
                msgDisplay.classList.remove('active');
                msgDisplay.style.display = 'none';
                spotlight.classList.remove('facilitator-active');

                // Show member name without special tag
                display.innerHTML = `
                    <span class="fw-name">${step.name}</span>
                `;
                display.classList.remove('facilitator-active-text');
                display.classList.add('active');

                const tOut = setTimeout(() => {
                    display.classList.remove('active');
                    currentStepIdx++;

                    const tNext = setTimeout(runNextStep, 300);
                    farewellTimeoutList.push(tNext);
                }, step.duration);
                farewellTimeoutList.push(tOut);
            }
        } else {
            // End of sequence, clean display and reveal outro
            display.innerHTML = '';
            display.classList.remove('active');
            outro.classList.add('visible');
        }
    }

    // Start sequence after 1s delay
    const tInit = setTimeout(runNextStep, 1000);
    farewellTimeoutList.push(tInit);
}

// ==== Background Music & Synthesis Fallback ====
const bgAudio = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle');
let audioContext = null;
let isAudioInitialized = false;
let isMuted = true;
let synthTimer = null;
let useSynthFallback = false;
let currentFadeAnimation = null;

// Track if audio source failed to load
const sourceEl = bgAudio.querySelector('source');
if (sourceEl) {
    sourceEl.addEventListener('error', () => {
        console.log("Local audio file not found. Falling back to synthetic ambient chords.");
        useSynthFallback = true;
        if (!isMuted && isAudioInitialized) {
            startSynthMusicLoop();
        }
    }, true);
}

// Immediate checks to avoid race conditions with preloading
if (bgAudio.networkState === 3 || bgAudio.error) {
    useSynthFallback = true;
}

// Synthetic Music Player: Warm, Nostalgic Ambient Piano Progression
const chords = [
    [57, 60, 64, 67, 71], // Am9 (A, C, E, G, B)
    [53, 57, 60, 64, 67], // Fmaj9 (F, A, C, E, G)
    [48, 55, 59, 62, 64], // Cmaj9 (C, G, B, D, E)
    [55, 59, 62, 64, 67]  // G6 (G, B, D, E, G)
];

function playSynthChord(notes) {
    if (!audioContext || isMuted) return;

    const now = audioContext.currentTime;
    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, now);
    filter.Q.setValueAtTime(1, now);
    filter.connect(audioContext.destination);

    notes.forEach((midiNote, index) => {
        const osc = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440 * Math.pow(2, (midiNote - 69) / 12), now);

        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.04, now + 0.8 + index * 0.2);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

        osc.connect(gainNode);
        gainNode.connect(filter);

        osc.start(now);
        osc.stop(now + 4.5);
    });
}

function startSynthMusicLoop() {
    if (synthTimer) clearTimeout(synthTimer);
    let chordIdx = 0;

    function loop() {
        if (isMuted) return;
        playSynthChord(chords[chordIdx]);
        chordIdx = (chordIdx + 1) % chords.length;
        synthTimer = setTimeout(loop, 4500);
    }

    loop();
}

function fadeInMusic(audioElement, targetVolume = 0.3, duration = 2000) {
    if (currentFadeAnimation) cancelAnimationFrame(currentFadeAnimation);

    audioElement.volume = 0;
    let startTime = performance.now();

    function adjustVolume(time) {
        if (isMuted) return;
        let elapsed = time - startTime;
        let progress = Math.min(elapsed / duration, 1);
        audioElement.volume = progress * targetVolume;
        if (progress < 1) {
            currentFadeAnimation = requestAnimationFrame(adjustVolume);
        }
    }
    currentFadeAnimation = requestAnimationFrame(adjustVolume);
}

function fadeOutMusic(audioElement, duration = 3000) {
    if (currentFadeAnimation) cancelAnimationFrame(currentFadeAnimation);

    let startTime = performance.now();
    let startVolume = audioElement.volume;

    function adjustVolume(time) {
        let elapsed = time - startTime;
        let progress = Math.min(elapsed / duration, 1);
        audioElement.volume = startVolume * (1 - progress);
        if (progress < 1) {
            currentFadeAnimation = requestAnimationFrame(adjustVolume);
        } else {
            audioElement.pause();
        }
    }
    currentFadeAnimation = requestAnimationFrame(adjustVolume);
}

function playMusic() {
    if (isMuted) return;

    if (bgAudio.networkState === 3 || bgAudio.error) {
        useSynthFallback = true;
    }

    if (useSynthFallback) {
        if (audioContext) {
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
            startSynthMusicLoop();
        }
    } else {
        bgAudio.volume = 0;
        bgAudio.play()
            .then(() => {
                fadeInMusic(bgAudio, 0.3, 2000);
            })
            .catch(err => {
                console.log("Playback prevented or source error, checking fallback:", err);
                if (err.name !== 'NotAllowedError' || bgAudio.networkState === 3 || bgAudio.error) {
                    useSynthFallback = true;
                    if (audioContext) {
                        if (audioContext.state === 'suspended') {
                            audioContext.resume();
                        }
                        startSynthMusicLoop();
                    }
                }
            });
    }
}

function pauseMusic() {
    if (useSynthFallback) {
        if (synthTimer) clearTimeout(synthTimer);
    } else {
        bgAudio.pause();
    }
}

function initializeAudio() {
    if (isAudioInitialized) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
        audioContext = new AudioContextClass();
    }

    isAudioInitialized = true;
    isMuted = false;
    musicToggleBtn.classList.remove('muted');

    playMusic();
}

// Toggle audio via user click
musicToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isAudioInitialized) {
        initializeAudio();
        return;
    }

    isMuted = !isMuted;

    if (isMuted) {
        musicToggleBtn.classList.add('muted');
        pauseMusic();
    } else {
        musicToggleBtn.classList.remove('muted');
        playMusic();
    }
});

// Auto-play audio on first touch/click anywhere
document.addEventListener('click', () => {
    if (!isAudioInitialized) {
        initializeAudio();
    }
}, { once: true });

// Attempt autoplay on page load if browser allows it
window.addEventListener('DOMContentLoaded', () => {
    bgAudio.volume = 0.3;
    const autoPlayPromise = bgAudio.play();
    if (autoPlayPromise !== undefined) {
        autoPlayPromise.then(() => {
            isAudioInitialized = true;
            isMuted = false;
            musicToggleBtn.classList.remove('muted');
            fadeInMusic(bgAudio, 0.3, 2000);
        }).catch(err => {
            console.log("Autoplay blocked. Waiting for first interaction.");
        });
    }
});

// ==== Slide 6: Fade Out Actions ====
function startCreditsMusicFade() {
    if (useSynthFallback) {
        if (synthTimer) clearTimeout(synthTimer);
    } else {
        fadeOutMusic(bgAudio, 8000); // 8 seconds fade out
    }
}

function resetAudioVolume() {
    isMuted = false;
    musicToggleBtn.classList.remove('muted');
    if (useSynthFallback) {
        startSynthMusicLoop();
    } else {
        bgAudio.volume = 0;
        bgAudio.play().then(() => {
            fadeInMusic(bgAudio, 0.3, 2000);
        }).catch(() => { });
    }
}

// ==== Canvas Particles (Star Field Effect) ====
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 45;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.2 + 0.6;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.alpha = Math.random() * 0.7 + 0.3;
        this.fade = Math.random() * 0.005 + 0.002;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Fade in and out
        this.alpha -= this.fade;
        if (this.alpha <= 0) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        // Warm gold or subtle silver stars
        ctx.fillStyle = Math.random() > 0.4 ? 'rgba(212, 175, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.shadowBlur = this.size * 5;
        ctx.shadowColor = 'rgba(212, 175, 55, 0.8)';
        ctx.fill();
        ctx.restore();
    }
}

// Initialize particles
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw deep background gradient highlight slightly offset
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
    );
    gradient.addColorStop(0, 'rgba(12, 27, 51, 0.15)');
    gradient.addColorStop(1, 'rgba(2, 8, 19, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateParticles);
}

// Start Star Particles Loop
animateParticles();

// Initialize first slide view
showSlide(0);
