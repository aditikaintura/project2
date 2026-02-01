

const button = document.getElementById('theme-switcher-button');
const dropdown = document.getElementById('theme-dropdown');
const statu = document.getElementById('status');

// Toggle dropdown
button.addEventListener('click', () => {
  const isHidden = dropdown.hasAttribute('hidden');
  if (isHidden) {
    dropdown.removeAttribute('hidden');
    dropdown.classList.add('show');
  } else {
    dropdown.classList.remove('show');
    setTimeout(() => dropdown.setAttribute('hidden', ''), 300);
  }
});

// Handle theme selection
dropdown.addEventListener('click', (event) => {
  const selectedId = event.target.id; // e.g., "theme-dark"
  if (!selectedId) return;

  // Set body class exactly
  document.body.className = selectedId;

  // Update status
  statu.textContent = `Theme switched to ${selectedId.replace('theme-', '')}`;

  // Close dropdown
  dropdown.classList.remove('show');
  setTimeout(() => dropdown.setAttribute('hidden', ''), 300);
});
