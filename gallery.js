(() => {
  const filters = [...document.querySelectorAll('.filter')];
  const albums = [...document.querySelectorAll('[data-album]')];
  const galleryData = {};
  for (const album of albums) {
    galleryData[album.dataset.album] = [...album.querySelectorAll('.photo img')].map(img => ({src:img.getAttribute('src'),alt:img.alt}));
  }
  function showHouse(house) {
    filters.forEach(btn => {
      const active = btn.dataset.filter === house;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    albums.forEach(album => {album.hidden = album.dataset.album !== house});
  }
  filters.forEach(btn => btn.addEventListener('click', () => showHouse(btn.dataset.filter)));
  document.querySelectorAll('[data-show]').forEach(link => link.addEventListener('click', () => showHouse(link.dataset.show)));
  showHouse('1');
  const viewer = document.querySelector('#lightbox');
  const photo = document.querySelector('#viewer-image');
  const caption = document.querySelector('#viewer-caption');
  const previous = document.querySelector('#previous-photo');
  const next = document.querySelector('#next-photo');
  let house = '1', index = 0, opener;
  function render() {
    const images = galleryData[house];
    const item = images[index];
    photo.src = item.src;
    photo.alt = 'House ' + house + ': ' + item.alt;
    caption.textContent = 'House ' + house + ' · ' + (index + 1) + ' / ' + images.length + ' · ' + item.alt;
  }
  function move(delta) {
    index = (index + delta + galleryData[house].length) % galleryData[house].length;
    render();
  }
  document.querySelectorAll('button[data-house]').forEach(btn => btn.addEventListener('click', () => {
    house = btn.dataset.house; index = Number(btn.dataset.index); opener = btn;
    render(); viewer.showModal(); document.body.style.overflow = 'hidden';
  }));
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {document.body.style.overflow = ''; opener?.focus()});
  viewer.addEventListener('click', event => {if(event.target === viewer) viewer.close()});
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {event.preventDefault(); move(-1)}
    if (event.key === 'ArrowRight') {event.preventDefault(); move(1)}
  });
})();
