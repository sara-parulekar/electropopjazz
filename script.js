document.addEventListener('DOMContentLoaded', function() {

    // Smooth scrolling for playlists
    const scrollIndicators = document.querySelectorAll('.scroll-indicator');
    
    scrollIndicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            const playlistSection = indicator.nextElementSibling;
            playlistSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Real audio playback using a shared Audio element
    const playButtons = document.querySelectorAll('.play-button');
    const sharedAudio = new Audio();
    sharedAudio.preload = 'metadata';
    let currentButton = null;
    let currentItem = null;

    function setPlayingUI(button, item, isPlaying) {
        if (!button || !item) return;
        if (isPlaying) {
            button.textContent = '⏸';
            button.style.background = 'rgba(255, 255, 255, 0.3)';
            item.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.3)';
        } else {
            button.textContent = '▶';
            button.style.background = '';
            item.style.boxShadow = '';
        }
    }

    playButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const item = button.closest('.playlist-item, .setlist-item');
            if (!item) return;
            const src = item.getAttribute('data-audio');
            if (!src) return;

            // Toggle same item
            if (currentItem === item) {
                if (sharedAudio.paused) {
                    sharedAudio.play();
                    setPlayingUI(button, item, true);
                } else {
                    sharedAudio.pause();
                    setPlayingUI(button, item, false);
                }
                return;
            }

            // Switch to new item
            if (!sharedAudio.paused) sharedAudio.pause();
            if (currentButton && currentItem) setPlayingUI(currentButton, currentItem, false);

            sharedAudio.src = src;
            sharedAudio.currentTime = 0;
            sharedAudio.play();

            setPlayingUI(button, item, true);
            currentButton = button;
            currentItem = item;
        });
    });

    sharedAudio.addEventListener('ended', () => {
        if (currentButton && currentItem) setPlayingUI(currentButton, currentItem, false);
    });

    // Add some visual effects
    const playlistItems = document.querySelectorAll('.playlist-item');
    
    playlistItems.forEach((item, index) => {
        // Staggered animation on load
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 1000 + (index * 100));
    });

    // Wave text setup: wrap characters in spans and stagger delays
    const waveElements = document.querySelectorAll('.wave-text');
    waveElements.forEach(el => {
        const original = el.textContent;
        const chars = Array.from(original);
        const spans = chars.map((ch, idx) => {
            const s = document.createElement('span');
            s.textContent = ch === ' ' ? '\u00A0' : ch;
            s.style.animationDelay = `${idx * 0.06}s`;
            return s;
        });
        el.textContent = '';
        spans.forEach(s => el.appendChild(s));
    });

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === '1') {
            window.location.href = 'electropop.html';
        } else if (e.key === '2') {
            window.location.href = 'jazz.html';
        }
    });
});
