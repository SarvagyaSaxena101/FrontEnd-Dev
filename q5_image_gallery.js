// Q5 - Image Gallery with Modal Preview
const imageGrid = document.getElementById('imageGrid');

// Use placeholder images from picsum.photos for demo
const imageUrls = [
  'https://picsum.photos/id/1015/600/400',
  'https://picsum.photos/id/1025/600/400',
  'https://picsum.photos/id/1035/600/400',
  'https://picsum.photos/id/1045/600/400',
  'https://picsum.photos/id/1055/600/400',
  'https://picsum.photos/id/1065/600/400'
];

// Build grid
imageUrls.forEach(url => {
  const img = document.createElement('img');
  img.src = url;
  img.alt = 'Gallery image';
  imageGrid.appendChild(img);
});

// Create modal elements (hidden initially)
let overlay = null;

function openModal(imgSrc) {
  if (overlay) return; // already open
  overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  const modal = document.createElement('div');
  modal.className = 'modal-content';

  const bigImg = document.createElement('img');
  bigImg.src = imgSrc;
  modal.appendChild(bigImg);
  overlay.appendChild(modal);

  // Clicking outside modal (overlay) closes modal
  overlay.addEventListener('click', () => closeModal());

  // Prevent clicks inside modal from closing it
  modal.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.body.appendChild(overlay);
}

function closeModal() {
  if (!overlay) return;
  overlay.remove();
  overlay = null;
}

// Delegate click events from grid
imageGrid.addEventListener('click', (e) => {
  const img = e.target.closest('img');
  if (!img) return;
  openModal(img.src);
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
