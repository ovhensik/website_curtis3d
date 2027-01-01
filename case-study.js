const applyCaseStudyScale = () => {
    const fit = Math.min(window.innerWidth / 1344, window.innerHeight / 756);
    const scale = Math.min(3, Math.max(1, fit));
    document.documentElement.style.setProperty('--ui-scale', scale.toFixed(3));
};

applyCaseStudyScale();
window.addEventListener('resize', applyCaseStudyScale, { passive: true });

document.querySelectorAll('video').forEach((video) => {
    video.addEventListener('play', () => {
        document.querySelectorAll('video').forEach((otherVideo) => {
            if (otherVideo !== video) {
                otherVideo.pause();
            }
        });
    });
});
