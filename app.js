const heroPhoto = document.querySelector('.hero-photo');
if (heroPhoto) {
  heroPhoto.addEventListener('error', () => {
    heroPhoto.remove();
    document.querySelector('.photo-shell')?.classList.add('photo-unavailable');
  }, { once: true });
}
