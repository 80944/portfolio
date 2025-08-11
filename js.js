// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- Image Gallery Modal Logic ---

const brandProjectCard = document.getElementById('brand-project');
const modal = document.getElementById('brands-modal');
const closeButton = document.querySelector('.close-button');
const galleryImagesContainer = document.querySelector('.gallery-images');
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');
const totalImages = galleryImagesContainer.children.length;
let currentIndex = 0;

// Function to open the modal
function openModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Function to close the modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable background scrolling
}

// Function to update the image display
function updateGallery() {
    const offset = -currentIndex * 100;
    galleryImagesContainer.style.transform = `translateX(${offset}%)`;
}

// Event listeners
brandProjectCard.addEventListener('click', openModal);
closeButton.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Navigation buttons
prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalImages - 1;
    updateGallery();
});

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex < totalImages - 1) ? currentIndex + 1 : 0;
    updateGallery();
});