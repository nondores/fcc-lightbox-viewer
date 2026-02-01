const galleryItems = document.querySelectorAll('.gallery-item');
const lightBox =document.querySelector('.lightbox');
const lightBoxImage = document.getElementById('lightbox-image');
const closeButton = document.getElementById('close-btn');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.src.replace('-thumbnail', '');
        lightBoxImage.src = imgSrc;
        lightBox.style.display = 'flex';
    });
});

const hideLightBox = () => {
    lightBox.style.display = 'none';
    lightBoxImage.src = ''
}

closeButton.addEventListener('click', hideLightBox);

lightBox.addEventListener('click', (e) => {
    if (e.target === lightBox) {
        hideLightBox();
    }
})