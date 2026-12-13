/**
 * Demo 6: Cap Blanc Digital Wedding Invitation
 * Arjun Menon & Devika Nair — May 23, 2027
 * Interactive Engine: Envelope, Audio, Countdown, Petals, Scratch Reveal, Calendar & RSVP
 */

(function () {
    'use strict';

    // Target Muhurtham Date: 23 May 2027 at 09:45 AM IST (+05:30)
    const TARGET_DATE = new Date('2027-05-23T09:45:00+05:30').getTime();

    // Elements
    // Cinematic Intro Sequence Elements
    const overlay = document.getElementById('weiOverlay');
    const videoWrap = document.getElementById('weiVideoWrap');
    const video = document.getElementById('weiVideo');
    const skipBtn = document.getElementById('weiSkipBtn');
    const bgAudio = document.getElementById('bg-audio');
    const audioToggleBtn = document.getElementById('audio-toggle-btn');
    const mobileAudioPill = document.getElementById('mobile-audio-pill');
    const audioLabel = document.querySelector('.audio-label');
    const petalsCanvas = document.getElementById('petals-canvas');
    const scratchCanvas = document.getElementById('scratch-canvas');
    const storyToggleBtn = document.getElementById('btn-story-toggle');
    const storySnippet = document.getElementById('story-snippet');
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpStatus = document.getElementById('rsvp-status-message');
    const calModal = document.getElementById('calendar-modal');
    const calModalTitle = document.getElementById('cal-modal-title');
    const calGoogleLink = document.getElementById('cal-google-link');
    const btnAppleIcs = document.getElementById('btn-apple-ics');
    const btnCloseCal = document.getElementById('btn-close-cal-modal');
    const btnAddCalMuhurtham = document.getElementById('btn-add-cal-muhurtham');
    const btnAddCalReception = document.getElementById('btn-add-cal-reception');
    const heroVideo = document.getElementById('hero-archway-video');
    const btnShareWa = document.getElementById('btn-share-wa');
    const btnCopyLink = document.getElementById('btn-copy-link');

    let isAudioPlaying = false;
    let currentCalEvent = 'muhurtham';
    let done = false;
    let audioUnlocked = false;

    // Start video playback immediately if allowed
    if (heroVideo) {
        heroVideo.play().catch(() => {});
    }

    /* ==========================================================================
       1. CINEMATIC ENVELOPE OVERLAY & VIDEO UNVEIL SEQUENCE
       ========================================================================== */

    // Touchstart audio priming
    function unlockAudio() {
        if (audioUnlocked || !bgAudio) return;
        audioUnlocked = true;
        const p = bgAudio.play();
        if (p && p.then) {
            p.then(function () {
                bgAudio.pause();
                bgAudio.currentTime = 0;
            }).catch(function () {});
        } else {
            bgAudio.pause();
        }
    }

    function startVideo() {
        if (done) return;
        done = true;

        // Fade out initial envelope
        if (overlay) {
            overlay.style.opacity = '0';
            overlay.style.pointerEvents = 'none';
            setTimeout(function () {
                overlay.style.display = 'none';
            }, 1400);
        }

        let videoWatchdog = null;

        // Show and play opening envelope video
        if (videoWrap && video) {
            videoWrap.classList.add('wei-video-in');
            const vp = video.play();
            if (vp && vp.catch) vp.catch(function () {});

            // Safety watchdog: Video is 4.8s. Force complete after 5.5s
            videoWatchdog = setTimeout(function () {
                if (!video.dataset.fading) {
                    video.dataset.fading = '1';
                    endSequence();
                }
            }, 5500);

            // Tapping anywhere on video screen also immediately completes sequence
            videoWrap.addEventListener('click', function () {
                if (!video.dataset.fading) {
                    video.dataset.fading = '1';
                    if (videoWatchdog) clearTimeout(videoWatchdog);
                    endSequence();
                }
            });
        } else {
            endSequence();
        }
    }

    function endSequence() {
        if (videoWrap) {
            videoWrap.classList.add('wei-fade-out');
            setTimeout(function () {
                videoWrap.style.display = 'none';
                videoWrap.style.pointerEvents = 'none';
                if (video) video.pause();
            }, 1200);
        }

        document.body.classList.add('invitation-revealed');

        if (audioToggleBtn) {
            audioToggleBtn.style.visibility = 'visible';
            audioToggleBtn.style.opacity = '1';
            audioToggleBtn.style.pointerEvents = 'auto';
        }

        playAudio();

        const heroSection = document.getElementById('hero');
        if (heroSection && !heroSection.classList.contains('hero-active')) {
            heroSection.classList.add('hero-active');
        }
        if (heroVideo && heroVideo.paused) {
            heroVideo.play().catch(function () {});
        }
        if (typeof initPetalsCanvas === 'function') {
            initPetalsCanvas();
        }
        if (typeof initScrollReveal === 'function') {
            initScrollReveal();
        }
    }

    if (overlay) {
        overlay.addEventListener('touchstart', unlockAudio, { passive: true });
        overlay.addEventListener('click', startVideo);
    }

    if (skipBtn) {
        skipBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (video) video.pause();
            if (overlay) {
                overlay.style.opacity = '0';
                overlay.style.pointerEvents = 'none';
                overlay.style.display = 'none';
            }
            if (videoWrap) {
                videoWrap.style.pointerEvents = 'none';
                videoWrap.style.display = 'none';
            }
            endSequence();
        });
    }

    // Smoothly fade video 0.8s before end
    if (video) {
        video.addEventListener('timeupdate', function () {
            if (video.duration && video.currentTime >= video.duration - 0.8 && !video.dataset.fading) {
                video.dataset.fading = '1';
                endSequence();
            }
        });

        video.addEventListener('ended', endSequence);
    }

    // Fast preview bypass via URL parameter (?preview=1 or ?skip=1)
    if (new URLSearchParams(window.location.search).has('skip') || new URLSearchParams(window.location.search).has('preview')) {
        if (overlay) {
            overlay.style.display = 'none';
            overlay.style.pointerEvents = 'none';
        }
        if (videoWrap) {
            videoWrap.style.display = 'none';
            videoWrap.style.pointerEvents = 'none';
        }
        document.body.classList.add('invitation-revealed');
        const heroSection = document.getElementById('hero');
        if (heroSection) heroSection.classList.add('hero-active');
        if (audioToggleBtn) {
            audioToggleBtn.style.visibility = 'visible';
            audioToggleBtn.style.opacity = '1';
            audioToggleBtn.style.pointerEvents = 'auto';
        }
        document.querySelectorAll(
            '.reveal-anim, .reveal-fade-up, .scale-up, ' +
            '.riviera-celebration-card-wrap, .cartouche-header-group, ' +
            '.cartouche-date-highlight, .cartouche-date-number, .cartouche-muhurtham-block, ' +
            '.cartouche-reception-block, .cartouche-address-block, .cartouche-action-bar'
        ).forEach(el => el.classList.add('revealed'));
        if (window.location.hash) {
            const targetEl = document.querySelector(window.location.hash);
            if (targetEl) {
                window.scrollTo(0, targetEl.offsetTop);
            }
        }
    }

    // Audio Play/Pause
    function playAudio() {
        if (!bgAudio) return;
        bgAudio.play().then(() => {
            isAudioPlaying = true;
            updateAudioUI(true);
        }).catch((err) => {
            console.log('Audio autoplay prevented or waiting for user interaction:', err);
            updateAudioUI(false);
        });
    }

    function pauseAudio() {
        if (!bgAudio) return;
        bgAudio.pause();
        isAudioPlaying = false;
        updateAudioUI(false);
    }

    function toggleAudio() {
        if (isAudioPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    }

    function updateAudioUI(playing) {
        if (audioToggleBtn) {
            audioToggleBtn.classList.toggle('playing', playing);
            if (audioLabel) audioLabel.textContent = playing ? 'Pause Music' : 'Play Music';
        }
        if (mobileAudioPill) {
            mobileAudioPill.classList.toggle('playing', playing);
        }
    }

    if (audioToggleBtn) audioToggleBtn.addEventListener('click', toggleAudio);
    if (mobileAudioPill) mobileAudioPill.addEventListener('click', toggleAudio);


    /* ==========================================================================
       3. LIVE COUNTDOWN TIMER
       ========================================================================== */
    const daysEl = document.getElementById('cnt-days');
    const hoursEl = document.getElementById('cnt-hours');
    const minutesEl = document.getElementById('cnt-minutes');
    const secondsEl = document.getElementById('cnt-seconds');

    function setUnitValue(el, val) {
        if (!el) return;
        const str = String(val).padStart(2, '0');
        if (el.textContent !== str) {
            el.textContent = str;
            el.classList.remove('cnt-tick');
            void el.offsetWidth; // force reflow for micro-animation
            el.classList.add('cnt-tick');
            setTimeout(() => el.classList.remove('cnt-tick'), 350);
        }
    }

    function updateCountdown() {
        const now = Date.now();
        const diff = TARGET_DATE - now;

        if (diff <= 0) {
            if (daysEl) daysEl.textContent = '00';
            if (hoursEl) hoursEl.textContent = '00';
            if (minutesEl) minutesEl.textContent = '00';
            if (secondsEl) secondsEl.textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setUnitValue(daysEl, days);
        setUnitValue(hoursEl, hours);
        setUnitValue(minutesEl, minutes);
        setUnitValue(secondsEl, seconds);
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    /* ==========================================================================
       4. AMBIENT FALLING PETALS CANVAS
       ========================================================================== */
    let petalsAnimationId;
    function initPetalsCanvas() {
        if (!petalsCanvas) return;
        const ctx = petalsCanvas.getContext('2d');
        let width = (petalsCanvas.width = window.innerWidth);
        let height = (petalsCanvas.height = window.innerHeight);

        window.addEventListener('resize', () => {
            width = petalsCanvas.width = window.innerWidth;
            height = petalsCanvas.height = window.innerHeight;
        });

        const petalCount = 28;
        const petals = [];

        for (let i = 0; i < petalCount; i++) {
            petals.push({
                x: Math.random() * width,
                y: Math.random() * height - height,
                size: Math.random() * 8 + 6,
                speedY: Math.random() * 0.9 + 0.6,
                speedX: Math.random() * 0.6 - 0.3,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.02,
                opacity: Math.random() * 0.6 + 0.35,
                sway: Math.random() * 2 + 1,
                swaySpeed: Math.random() * 0.015 + 0.008,
                swayAngle: Math.random() * Math.PI * 2,
            });
        }

        function drawPetal(ctx, p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.globalAlpha = p.opacity;

            // Soft white/cream petal gradient
            const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, p.size);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.7, '#F7FAFC');
            grad.addColorStop(1, '#E6EFF4');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.65, p.size, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }

        function animatePetals() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < petals.length; i++) {
                const p = petals[i];
                p.swayAngle += p.swaySpeed;
                p.x += Math.sin(p.swayAngle) * p.sway + p.speedX;
                p.y += p.speedY;
                p.rotation += p.rotSpeed;

                if (p.y > height + 20) {
                    p.y = -20;
                    p.x = Math.random() * width;
                }
                if (p.x > width + 20) p.x = -20;
                if (p.x < -20) p.x = width + 20;

                drawPetal(ctx, p);
            }
            petalsAnimationId = requestAnimationFrame(animatePetals);
        }

        if (petalsAnimationId) cancelAnimationFrame(petalsAnimationId);
        animatePetals();
    }

    /* ==========================================================================
       5. INTERACTIVE CAMEO SCRATCH REVEAL
       ========================================================================== */
    function initScratchCard() {
        if (!scratchCanvas) return;
        const ctx = scratchCanvas.getContext('2d');
        const container = scratchCanvas.parentElement; // .cameo-scratch-clipper
        if (!container) return;

        let rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            setTimeout(initScratchCard, 100);
            return;
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = rect.width;
        const h = rect.height;

        scratchCanvas.width = Math.round(w * dpr);
        scratchCanvas.height = Math.round(h * dpr);
        ctx.scale(dpr, dpr);

        // Cap Blanc sage green shimmering foil
        ctx.fillStyle = 'rgba(168, 198, 160, 0.95)';
        ctx.fillRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(w * 0.48, h * 0.38, 0, w * 0.48, h * 0.38, Math.max(w, h) * 0.7);
        grad.addColorStop(0, 'rgba(240, 252, 238, 0.55)');
        grad.addColorStop(0.45, 'rgba(192, 218, 185, 0.28)');
        grad.addColorStop(1, 'rgba(110, 140, 104, 0.22)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Fine stippled sparkles & micro-stars
        const dotCount = Math.floor((w * h) / 110);
        for (let i = 0; i < dotCount; i++) {
            const sx = Math.random() * w;
            const sy = Math.random() * h;
            const rand = Math.random();
            ctx.fillStyle = rand < 0.45
                ? 'rgba(124, 154, 107, 0.15)'
                : rand < 0.82
                ? 'rgba(202, 226, 196, 0.25)'
                : 'rgba(255, 255, 250, 0.42)';
            ctx.beginPath();
            ctx.arc(sx, sy, Math.random() * 1.4 + 0.4, 0, Math.PI * 2);
            ctx.fill();
        }

        let isScratching = false;
        let cleared = false;
        let lastX = 0;
        let lastY = 0;
        let scratchMoveCount = 0;
        const prompt = document.getElementById('scratch-prompt');

        function getPos(e) {
            const cRect = scratchCanvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: clientX - cRect.left,
                y: clientY - cRect.top
            };
        }

        function drawScratchPoint(x, y) {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 30, 0, Math.PI * 2);
            ctx.fill();
            hidePrompt();
        }

        function drawScratchLine(x1, y1, x2, y2) {
            ctx.globalCompositeOperation = 'destination-out';
            const dist = Math.hypot(x2 - x1, y2 - y1);
            const steps = Math.max(1, Math.ceil(dist / 4));
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const x = x1 + (x2 - x1) * t;
                const y = y1 + (y2 - y1) * t;
                ctx.beginPath();
                ctx.arc(x, y, 30, 0, Math.PI * 2);
                ctx.fill();
            }
            hidePrompt();
        }

        function hidePrompt() {
            if (prompt && prompt.style.opacity !== '0') {
                prompt.style.transition = 'opacity 0.4s ease';
                prompt.style.opacity = '0';
                prompt.style.pointerEvents = 'none';
            }
        }

        function checkClearedPercentage() {
            if (cleared) return;
            scratchMoveCount++;
            if (scratchMoveCount % 7 !== 0) return;

            try {
                const imgData = ctx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height);
                let transparentPixels = 0;
                const sampleStep = 32;
                const totalSamples = imgData.data.length / (4 * sampleStep);

                for (let i = 3; i < imgData.data.length; i += 4 * sampleStep) {
                    if (imgData.data[i] < 32) transparentPixels++;
                }

                const ratio = transparentPixels / totalSamples;
                if (ratio >= 0.42) {
                    revealAll();
                }
            } catch (err) {}
        }

        function revealAll() {
            if (cleared) return;
            cleared = true;
            hidePrompt();
            const clipper = document.getElementById('scratch-canvas-container');
            if (clipper) {
                clipper.style.transition = 'opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
                clipper.style.opacity = '0';
                setTimeout(() => {
                    clipper.style.display = 'none';
                }, 700);
            }
        }

        // Mouse Events
        scratchCanvas.addEventListener('mousedown', (e) => {
            if (cleared) return;
            isScratching = true;
            const pos = getPos(e);
            lastX = pos.x;
            lastY = pos.y;
            drawScratchPoint(pos.x, pos.y);
        });

        window.addEventListener('mousemove', (e) => {
            if (!isScratching || cleared) return;
            const pos = getPos(e);
            drawScratchLine(lastX, lastY, pos.x, pos.y);
            lastX = pos.x;
            lastY = pos.y;
            checkClearedPercentage();
        });

        window.addEventListener('mouseup', () => {
            isScratching = false;
        });

        // Touch Events
        scratchCanvas.addEventListener('touchstart', (e) => {
            if (cleared) return;
            e.preventDefault();
            isScratching = true;
            const pos = getPos(e);
            lastX = pos.x;
            lastY = pos.y;
            drawScratchPoint(pos.x, pos.y);
        }, { passive: false });

        scratchCanvas.addEventListener('touchmove', (e) => {
            if (!isScratching || cleared) return;
            e.preventDefault();
            const pos = getPos(e);
            drawScratchLine(lastX, lastY, pos.x, pos.y);
            lastX = pos.x;
            lastY = pos.y;
            checkClearedPercentage();
        }, { passive: false });

        window.addEventListener('touchend', () => {
            isScratching = false;
        });

        if (prompt) {
            prompt.addEventListener('click', revealAll);
        }
    }

    setTimeout(initScratchCard, 350);

    /* ==========================================================================
       6. OUR STORY TOGGLE
       ========================================================================== */
    if (storyToggleBtn && storySnippet) {
        storyToggleBtn.addEventListener('click', () => {
            const isHidden = storySnippet.classList.contains('hidden');
            storySnippet.classList.toggle('hidden', !isHidden);
            storyToggleBtn.textContent = isHidden ? 'Close Story' : 'Our Story';
        });
    }

    /* ==========================================================================
       7. ATTENDANCE RADIO TOGGLE
       ========================================================================== */
    const radioCards = document.querySelectorAll('.radio-card');
    const guestCountGroup = document.getElementById('guests-count-group');

    radioCards.forEach((card) => {
        card.addEventListener('click', () => {
            radioCards.forEach((c) => c.classList.remove('active'));
            card.classList.add('active');
            const val = card.querySelector('input').value;
            if (guestCountGroup) {
                guestCountGroup.style.display = val === 'declined' ? 'none' : 'flex';
            }
        });
    });

    /* ==========================================================================
       8. RSVP FORM SUBMISSION
       ========================================================================== */
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('guest-name').value.trim();
            if (!name) return;

            const submitBtn = document.getElementById('btn-submit-rsvp');
            submitBtn.disabled = true;
            submitBtn.textContent = 'CONFIRMING...';

            setTimeout(() => {
                submitBtn.textContent = 'CONFIRMED ✓';
                rsvpStatus.classList.remove('hidden');
                rsvpStatus.className = 'rsvp-status success';
                rsvpStatus.innerHTML = `<strong>Thank You, ${name}!</strong><br>Your response has been received with warm gratitude. We look forward to celebrating with you! ✨`;
                rsvpForm.reset();
            }, 600);
        });
    }

    /* ==========================================================================
       9. CALENDAR GENERATION & MODAL
       ========================================================================== */
    const eventsData = {
        muhurtham: {
            title: 'Wedding of Arjun Menon & Devika Nair (Auspicious Muhurtham)',
            details: 'Auspicious Muhurtham ceremony of Arjun Menon & Devika Nair between 09:45 AM and 10:30 AM at Lulu Bolgatty International Convention Centre, Bolgatty Island, Kochi.',
            location: 'Lulu Bolgatty International Convention Centre, Grand Hyatt, Bolgatty Island, Kochi, Kerala',
            startDate: '20270523T041500Z', // 09:45 AM IST = 04:15 UTC
            endDate: '20270523T050000Z',   // 10:30 AM IST = 05:00 UTC
            icsStart: '20270523T094500',
            icsEnd: '20270523T103000',
        },
        reception: {
            title: 'Wedding Reception: Arjun Menon & Devika Nair',
            details: 'Celebration dinner and reception honoring Arjun Menon & Devika Nair from 06:00 PM to 10:30 PM at Lulu Bolgatty International Convention Centre, Bolgatty Island, Kochi.',
            location: 'Lulu Bolgatty International Convention Centre, Grand Hyatt, Bolgatty Island, Kochi, Kerala',
            startDate: '20270522T123000Z', // 06:00 PM IST = 12:30 UTC
            endDate: '20270522T170000Z',   // 10:30 PM IST = 17:00 UTC
            icsStart: '20270522T180000',
            icsEnd: '20270522T223000',
        }
    };

    function openCalendarModal(eventType) {
        currentCalEvent = eventType;
        const ev = eventsData[eventType];
        if (calModalTitle) calModalTitle.textContent = `Save ${eventType === 'muhurtham' ? 'Muhurtham' : 'Reception'}`;

        const gUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${ev.startDate}/${ev.endDate}&details=${encodeURIComponent(ev.details)}&location=${encodeURIComponent(ev.location)}`;
        if (calGoogleLink) calGoogleLink.href = gUrl;

        calModal.classList.remove('hidden');
    }

    if (btnAddCalMuhurtham) {
        btnAddCalMuhurtham.addEventListener('click', () => openCalendarModal('muhurtham'));
    }
    if (btnAddCalReception) {
        btnAddCalReception.addEventListener('click', () => openCalendarModal('reception'));
    }

    if (btnCloseCal) {
        btnCloseCal.addEventListener('click', () => calModal.classList.add('hidden'));
    }
    if (calModal) {
        calModal.addEventListener('click', (e) => {
            if (e.target === calModal) calModal.classList.add('hidden');
        });
    }

    // Generate .ics file for Apple / Outlook
    if (btnAppleIcs) {
        btnAppleIcs.addEventListener('click', () => {
            const ev = eventsData[currentCalEvent];
            const icsContent = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//The Digital Yes//Cap Blanc Wedding//EN',
                'CALSCALE:GREGORIAN',
                'BEGIN:VEVENT',
                `SUMMARY:${ev.title}`,
                `DESCRIPTION:${ev.details}`,
                `LOCATION:${ev.location}`,
                `DTSTART:${ev.icsStart}`,
                `DTEND:${ev.icsEnd}`,
                'STATUS:CONFIRMED',
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${currentCalEvent}-arjun-devika.ics`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        });
    }

    /* ==========================================================================
       10. SHARE ON WHATSAPP & COPY LINK
       ========================================================================== */
    const shareMessage = `💍 *Wedding Invitation*\n\nTogether with their families,\n*Arjun Menon* & *Devika Nair*\ncordially invite you to celebrate their wedding.\n\n✨ *Wedding Reception*: Saturday, 22 May 2027 (06:00 PM - 10:30 PM)\n✨ *Auspicious Muhurtham*: Sunday, 23 May 2027 (09:45 AM - 10:30 AM)\n📍 *Venue*: Lulu Bolgatty International Convention Centre, Kochi\n\nOpen your private digital invitation here:\n${window.location.href}`;

    if (btnShareWa) {
        btnShareWa.addEventListener('click', () => {
            const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
            window.open(waUrl, '_blank');
        });
    }

    if (btnCopyLink) {
        btnCopyLink.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href).then(() => {
                const span = btnCopyLink.querySelector('span');
                const orig = span.textContent;
                span.textContent = 'Link Copied! ✓';
                setTimeout(() => { span.textContent = orig; }, 2000);
            }).catch(() => {
                prompt('Copy this invitation link:', window.location.href);
            });
        });
    }

    /* ==========================================================================
       11. LIVING SCROLL REVEAL OBSERVER ENGINE
       ========================================================================== */
    function initScrollReveal() {
        const targets = document.querySelectorAll(
            '.reveal-anim, .reveal-fade-up, .reveal-zoom, .reveal-left, .reveal-right, .scale-up, ' +
            '.cartouche-countdown-wrapper, .cartouche-title-script, .cartouche-target-label, .countdown-unit-box, ' +
            '.floral-garland-wrap, .welcome-scratch-header, ' +
            '.cameo-scratch-container, .garden-upper-svg-wrap, .sacred-invocation-block, ' +
            '.lineage-person-block, .sacred-wedding-knot-cluster, .garden-lineage-cordial-note, ' +
            '.garden-lower-svg-wrap, .riviera-celebration-card-wrap, .cartouche-header-group, ' +
            '.cartouche-date-highlight, .cartouche-date-number, .cartouche-muhurtham-block, .cartouche-reception-block, ' +
            '.cartouche-address-block, .cartouche-action-bar, .schedule-script-title, .schedule-subtitle, ' +
            '.timeline-day-header, .timeline-item, .pine-garland-divider-wrap, .cap-invitation-footer'
        );

        if (!targets.length) return;

        function checkElements() {
            const vh = window.innerHeight || document.documentElement.clientHeight || 800;
            targets.forEach((el) => {
                if (el.classList.contains('revealed')) return;
                const rect = el.getBoundingClientRect();
                if (rect.top <= vh - 20 && rect.bottom >= 0) {
                    el.classList.add('revealed');
                }
            });
        }

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.04,
                rootMargin: '0px 0px -25px 0px'
            });

            targets.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top <= (window.innerHeight || 800) - 20 && rect.bottom >= 0) {
                    el.classList.add('revealed');
                } else {
                    observer.observe(el);
                }
            });

            window.addEventListener('scroll', checkElements, { passive: true });
        } else {
            checkElements();
            window.addEventListener('scroll', checkElements, { passive: true });
        }

        window.addEventListener('resize', checkElements, { passive: true });
        window.addEventListener('orientationchange', checkElements, { passive: true });

        // Smooth scroll for hero discover button
        const btnDiscover = document.getElementById('btn-discover');
        if (btnDiscover) {
            const handleDiscover = (e) => {
                e.preventDefault();
                const target = document.getElementById('countdown');
                if (target) {
                    const targetTop = target.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
                    window.scrollTo({ top: targetTop, behavior: 'smooth' });
                    setTimeout(checkElements, 400);
                }
            };
            btnDiscover.addEventListener('click', handleDiscover);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollReveal);
    } else {
        initScrollReveal();
    }

})();
