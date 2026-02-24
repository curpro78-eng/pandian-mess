/**
 * பாண்டியன் மெஸ் — Pandian Mess | script.js
 * Cart system, menu rendering, billing, localStorage
 */

// =============================================
// MENU DATA — All items with Tamil & English
// =============================================
const menuData = {
  tiffin: [
    { id: 't1', ta: 'பரோட்டா', en: 'Parotta', price: 15, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80' },
    { id: 't2', ta: 'வீச்சு பரோட்டா', en: 'Veechu Parotta', price: 18, img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80' },
    { id: 't3', ta: 'கொத்து பரோட்டா', en: 'Kothu Parotta', price: 70, img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80' },
    { id: 't4', ta: 'சில்லி பரோட்டா', en: 'Chilli Parotta', price: 80, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80' },
    { id: 't5', ta: 'சப்பாத்தி', en: 'Chapati', price: 12, img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80' },
    { id: 't6', ta: 'நூடுல்ஸ்', en: 'Noodles', price: 65, img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80' },
    { id: 't7', ta: 'ஃப்ரைட் ரைஸ்', en: 'Fried Rice', price: 70, img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80' },
  ],
  gravy: [
    { id: 'g1', ta: 'சிக்கன் குழம்பு', en: 'Chicken Curry', price: 120, img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80' },
    { id: 'g2', ta: 'மட்டன் குழம்பு', en: 'Mutton Curry', price: 160, img: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=400&q=80' },
    { id: 'g3', ta: 'நாட்டுக் கோழி குழம்பு', en: 'Country Chicken Curry', price: 150, img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80' },
    { id: 'g4', ta: 'மீன் குழம்பு', en: 'Fish Curry', price: 130, img: 'https://images.unsplash.com/photo-1574500873202-c8eeefce0f4e?w=400&q=80' },
    { id: 'g5', ta: 'சிக்கன் சால்னா', en: 'Chicken Salna', price: 110, img: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80' },
  ],
  fry: [
    { id: 'f1', ta: 'சிக்கன் வருவல்', en: 'Chicken Fry', price: 140, img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80' },
    { id: 'f2', ta: 'மட்டன் வருவல்', en: 'Mutton Fry', price: 180, img: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400&q=80' },
    { id: 'f3', ta: 'நாட்டுக் கோழி வருவல்', en: 'Country Chicken Fry', price: 170, img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80' },
    { id: 'f4', ta: 'மீன் வறுவல்', en: 'Fish Fry', price: 150, img: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80' },
    { id: 'f5', ta: 'கல்லீரல் வருவல்', en: 'Liver Fry', price: 130, img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80' },
    { id: 'f6', ta: 'குடல் வருவல்', en: 'Intestine Fry', price: 120, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80' },
  ]
};

// =============================================
// CART — using localStorage for persistence
// =============================================
let cart = JSON.parse(localStorage.getItem('pandianCart') || '[]');

function saveCart() {
  localStorage.setItem('pandianCart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = total;
  document.getElementById('cartBadgeMob').textContent = total;
}

// =============================================
// RENDER MENU
// =============================================
function renderMenu() {
  renderCategory('tiffin-grid', menuData.tiffin);
  renderCategory('gravy-grid', menuData.gravy);
  renderCategory('fry-grid', menuData.fry);
}

function renderCategory(gridId, items) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = items.map(item => {
    const inCart = cart.find(c => c.id === item.id);
    const btnClass = inCart ? 'add-btn added' : 'add-btn';
    const btnText = inCart ? `✓ In Cart (${inCart.qty})` : '+ Add';
    return `
      <div class="food-card" id="card-${item.id}">
        <img class="food-card-img" src="${item.img}" alt="${item.en}"
          onerror="this.src='https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80'" />
        <div class="food-card-body">
          <div class="food-name-ta">${item.ta}</div>
          <div class="food-name-en">${item.en}</div>
        </div>
        <div class="food-card-footer">
          <span class="food-price">₹${item.price}</span>
          <button class="${btnClass}" id="btn-${item.id}" onclick="addToCart('${item.id}')">
            ${btnText}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// =============================================
// ADD TO CART
// =============================================
function addToCart(itemId) {
  // Find item across all categories
  const allItems = [...menuData.tiffin, ...menuData.gravy, ...menuData.fry];
  const item = allItems.find(i => i.id === itemId);
  if (!item) return;

  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
    showToast(`${item.ta} qty updated: ${existing.qty}`);
  } else {
    cart.push({ ...item, qty: 1 });
    showToast(`✓ ${item.ta} added to cart!`);
  }

  saveCart();
  // Update button in menu
  const btn = document.getElementById(`btn-${itemId}`);
  if (btn) {
    const updated = cart.find(c => c.id === itemId);
    btn.className = 'add-btn added';
    btn.textContent = `✓ In Cart (${updated.qty})`;
  }
}

// =============================================
// RENDER CART
// =============================================
function renderCart() {
  const empty = document.getElementById('cartEmpty');
  const items = document.getElementById('cartItems');
  const tbody = document.getElementById('cartTableBody');

  if (cart.length === 0) {
    empty.style.display = 'block';
    items.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  items.style.display = 'block';

  tbody.innerHTML = cart.map(item => `
    <tr>
      <td><strong>${item.ta}</strong><br><small style="color:#8b4513">${item.en}</small></td>
      <td>₹${item.price}</td>
      <td>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </td>
      <td><strong>₹${item.price * item.qty}</strong></td>
      <td><button class="remove-btn" onclick="removeItem('${item.id}')" title="Remove">🗑️</button></td>
    </tr>
  `).join('');

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  document.getElementById('cartSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('cartGST').textContent = `₹${gst}`;
  document.getElementById('cartTotal').textContent = `₹${total}`;
}

function changeQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== itemId);
    showToast('Item removed from cart');
  }
  saveCart();
  renderCart();
  // Refresh button state in menu
  const btn = document.getElementById(`btn-${itemId}`);
  if (btn) {
    const still = cart.find(c => c.id === itemId);
    if (still) {
      btn.className = 'add-btn added';
      btn.textContent = `✓ In Cart (${still.qty})`;
    } else {
      btn.className = 'add-btn';
      btn.textContent = '+ Add';
    }
  }
}

function removeItem(itemId) {
  const item = cart.find(c => c.id === itemId);
  if (item) showToast(`${item.ta} removed`);
  cart = cart.filter(c => c.id !== itemId);
  saveCart();
  renderCart();
  const btn = document.getElementById(`btn-${itemId}`);
  if (btn) { btn.className = 'add-btn'; btn.textContent = '+ Add'; }
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  // Reset all buttons
  document.querySelectorAll('.add-btn.added').forEach(btn => {
    btn.className = 'add-btn';
    btn.textContent = '+ Add';
  });
  showToast('Cart cleared!');
}

// =============================================
// RENDER BILL
// =============================================
function renderBill() {
  const empty = document.getElementById('billEmpty');
  const content = document.getElementById('billContent');
  const tbody = document.getElementById('billTableBody');

  if (cart.length === 0) {
    empty.style.display = 'block';
    content.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  content.style.display = 'block';

  // Date & Time
  const now = new Date();
  document.getElementById('billDate').textContent = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  document.getElementById('billTime').textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  tbody.innerHTML = cart.map(item => `
    <tr>
      <td>${item.ta} <span style="font-size:0.75rem;color:#888">(${item.en})</span></td>
      <td style="text-align:right">${item.qty}</td>
      <td style="text-align:right">₹${item.price}</td>
      <td style="text-align:right"><strong>₹${item.price * item.qty}</strong></td>
    </tr>
  `).join('');

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const grand = subtotal + gst;

  document.getElementById('billSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('billGST').textContent = `₹${gst}`;
  document.getElementById('billGrand').textContent = `₹${grand}`;
}

function printBill() {
  window.print();
}

// =============================================
// PAGE NAVIGATION
// =============================================
function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  // Show selected page
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Highlight nav link
  document.querySelectorAll('.nav-link').forEach(l => {
    if (l.getAttribute('href') === `#${page}`) l.classList.add('active');
  });

  // Run page-specific renders
  if (page === 'menu') renderMenu();
  if (page === 'cart') renderCart();
  if (page === 'bill') renderBill();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =============================================
// TOAST NOTIFICATION
// =============================================
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// =============================================
// MOBILE MENU TOGGLE
// =============================================
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  // Handle nav clicks via showPage
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        showPage(href.slice(1));
      }
    });
  });
});
