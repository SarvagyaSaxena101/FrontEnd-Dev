// Q1 - Dynamic Product List Manager
// Features: Add products, Edit inline, Delete, event delegation on <ul>

const productInput = document.getElementById('productInput');
const addProductBtn = document.getElementById('addProductBtn');
const productList = document.getElementById('productList');

let nextProductId = 1;

function createProductListItem(name) {
  const li = document.createElement('li');
  li.dataset.id = String(nextProductId++);
  li.innerHTML = `
    <span class="name">${escapeHtml(name)}</span>
    <span class="actions">
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </span>
  `;
  return li;
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

addProductBtn.addEventListener('click', () => {
  const name = productInput.value.trim();
  if (!name) return alert('Enter a product name');
  productList.appendChild(createProductListItem(name));
  productInput.value = '';
  productInput.focus();
});

// Event delegation: handle Edit and Delete from the parent <ul>
productList.addEventListener('click', (event) => {
  const target = event.target;
  const li = target.closest('li');
  if (!li) return;

  if (target.classList.contains('delete-btn')) {
    li.remove();
    return;
  }

  if (target.classList.contains('edit-btn')) {
    enterEditMode(li);
    return;
  }
});

// Allow pressing Enter to add product
productInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addProductBtn.click();
});

let currentEditing = null;

function enterEditMode(li) {
  if (currentEditing) saveEdit(currentEditing);
  const nameSpan = li.querySelector('.name');
  const currentText = nameSpan.textContent;
  const input = document.createElement('input');
  input.className = 'edit-input';
  input.value = currentText;

  // Replace name span with input
  li.insertBefore(input, nameSpan);
  nameSpan.style.display = 'none';
  input.focus();
  currentEditing = li;

  // Auto-save on blur (click outside) or Enter key
  function finishEdit() {
    saveEdit(li);
    cleanup();
  }
  function onKey(e) {
    if (e.key === 'Enter') finishEdit();
    if (e.key === 'Escape') cancelEdit(li);
  }
  function onDocClick(e) {
    if (!li.contains(e.target)) finishEdit();
  }
  function cleanup() {
    input.removeEventListener('blur', finishEdit);
    input.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onDocClick);
    currentEditing = null;
  }

  input.addEventListener('blur', finishEdit);
  input.addEventListener('keydown', onKey);
  document.addEventListener('click', onDocClick);

  // Save or cancel helpers
  function cancelEdit(liEl) {
    const inputEl = liEl.querySelector('.edit-input');
    const nameEl = liEl.querySelector('.name');
    if (inputEl) inputEl.remove();
    if (nameEl) nameEl.style.display = '';
  }
}

function saveEdit(li) {
  const input = li.querySelector('.edit-input');
  const nameSpan = li.querySelector('.name');
  if (!input || !nameSpan) return;
  const newValue = input.value.trim();
  if (newValue) {
    nameSpan.textContent = newValue;
  }
  input.remove();
  nameSpan.style.display = '';
}

// End of Q1
