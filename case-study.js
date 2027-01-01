const applyCaseStudyScale = () => {
    const fit = Math.min(window.innerWidth / 1344, window.innerHeight / 756);
    const boost = fit >= 1.15 && fit < 1.6 ? 1.1 : 1;
    const scale = Math.min(3, Math.max(1, fit * boost));
    document.documentElement.style.setProperty('--ui-scale', scale.toFixed(3));
};

applyCaseStudyScale();
window.addEventListener('resize', applyCaseStudyScale, { passive: true });

document.querySelectorAll('video').forEach((video) => {
    video.muted = true;
    video.autoplay = true;
    video.play().catch((error) => {
        console.error(`Unable to autoplay ${video.getAttribute('aria-label') || 'case-study video'}.`, error);
    });
});

const caseStudyPage = document.querySelector('.page');

if (caseStudyPage) {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('aria-label', 'Image preview');

    const closeButton = document.createElement('button');
    closeButton.className = 'image-lightbox-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close image preview');
    closeButton.textContent = '×';

    const lightboxImage = document.createElement('img');
    lightboxImage.className = 'image-lightbox-image';

    lightbox.append(closeButton, lightboxImage);
    document.body.append(lightbox);

    const openImage = (image) => {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
        closeButton.focus();
    };

    caseStudyPage.querySelectorAll('img').forEach((image) => {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', `Open larger view: ${image.alt || 'project image'}`);
    });

    caseStudyPage.addEventListener('click', (event) => {
        if (event.target instanceof HTMLImageElement) {
            openImage(event.target);
        }
    });

    caseStudyPage.addEventListener('keydown', (event) => {
        if (event.target instanceof HTMLImageElement && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            openImage(event.target);
        }
    });

    closeButton.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
}
