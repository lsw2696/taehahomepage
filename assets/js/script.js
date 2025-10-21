
async function loadJSON(url) {
  const res = await fetch(url);
  return await res.json();
}

// Load products
async function loadProducts() {
  const container = document.getElementById('product-list');
  if (!container) return;
  const data = await loadJSON('data/products.json');
  container.innerHTML = data.map(p => `
    <div class="col-md-4">
      <div class="card mb-4 shadow-sm">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
          <h5>${p.name}</h5>
          <p class="text-muted">${p.price.toLocaleString()}원</p>
          <p>${p.description}</p>
        </div>
      </div>
    </div>`).join('');
}

// Load notices
async function loadNotices(limit=null) {
  const container = document.getElementById('notice-list');
  if (!container) return;
  const data = await loadJSON('data/notice.json');
  let notices = data.sort((a,b)=> new Date(b.date)-new Date(a.date));
  if (limit) notices = notices.slice(0, limit);
  container.innerHTML = notices.map(n => `
    <div class="mb-3 p-3 border rounded bg-white shadow-sm">
      <h5>${n.title}</h5>
      <small class="text-muted">${n.date}</small>
      <p class="mt-2">${n.content}</p>
    </div>`).join('');
}

// Onload detect
window.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  loadNotices(3);
});
