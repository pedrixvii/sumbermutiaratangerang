const container = document.getElementById('document-links');

window.BSSMT_DOCUMENTS.forEach((doc) => {
  const link = document.createElement('a');
  link.className = 'doc-link';
  link.href = doc.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `Buka ${doc.title} dalam tab baru`);

  const number = document.createElement('span');
  number.className = 'number';
  number.textContent = doc.number;

  // Bungkus teks judul dengan <span> agar z-index berfungsi dan tampil di atas background
  const title = document.createElement('span');
  title.className = 'doc-title';
  title.textContent = doc.title;

  link.append(number, title);

  if (!doc.url || doc.url.startsWith('URL_DI_SINI')) {
    link.removeAttribute('href');
    link.classList.add('is-unconfigured');
    link.title = 'Link Google Drive belum diatur di links.js';
    link.addEventListener('click', (event) => event.preventDefault());
  }
  container.appendChild(link);
});
