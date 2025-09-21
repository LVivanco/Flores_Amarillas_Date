document.addEventListener('DOMContentLoaded', () => {
    const addButton = document.getElementById('addFlowerBtn');
    const flowerContainer = document.getElementById('flower-container');
    const pandaImage = document.getElementById('pandaImage');
    const specialPhotoModal = document.getElementById('specialPhotoModal');
    const closeButton = document.querySelector('.close-button');
    const modalText = document.querySelector('.modal-text');

    // Ocultar el modal al inicio (ajuste solicitado)
    specialPhotoModal.style.display = 'none';

    const yellowFlowers = ['🌼', '🌻', '💛', '✨', '⭐', '☀️'];

    addButton.addEventListener('click', () => {
        const randomFlower = yellowFlowers[Math.floor(Math.random() * yellowFlowers.length)];
        const flower = document.createElement('div');
        flower.textContent = randomFlower;
        flower.classList.add('flower');
        flower.style.left = `${Math.random() * 100}vw`;
        flower.style.animationDuration = `${Math.random() * 2 + 3}s`;
        flowerContainer.appendChild(flower);
        setTimeout(() => {
            flower.remove();
        }, 6000);
    });

    // Evento para hacer clic en el panda para mostrar Brown.jpg
    pandaImage.addEventListener('click', () => {
        specialPhotoModal.style.display = 'flex';
        modalText.textContent = '¡Gracias por ser mi persona especial! ❤️';
    });

    // Cerrar el modal al hacer clic en el botón de cerrar
    closeButton.addEventListener('click', () => {
        specialPhotoModal.style.display = 'none';
    });

    // Cerrar el modal si se hace clic fuera de la foto
    window.addEventListener('click', (event) => {
        if (event.target == specialPhotoModal) {
            specialPhotoModal.style.display = 'none';
        }
    });
});