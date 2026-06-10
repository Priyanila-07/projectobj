/**
 * AURA E-Commerce - Student Version JavaScript Code
 * Designed to be minimal, clean, and extremely easy to understand.
 */

// ==========================================================================
// 1. DEFAULT MOCK DATA (6 products instead of 8 to keep it minimal)
// ==========================================================================
const SEED_PRODUCTS = [
  {
    id: "p1",
    title: "Aura Noise-Cancelling Headphones",
    category: "Tech",
    price: 199.99,
    description: "Premium wireless over-ear headphones with active noise cancellation and comfort cushion earmuffs.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    badge: "Trending",
    rating: 5,
    reviews: [
      { username: "Alex Smith", rating: 5, comment: "Incredible bass and silent noise cancelling!" }
    ]
  },
  {
    id: "p2",
    title: "Chronos Glass Smartwatch",
    category: "Tech",
    price: 249.99,
    description: "Sleek fitness tracking smartwatch with a crystal display and long battery life.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    badge: "New",
    rating: 4,
    reviews: [
      { username: "Jane Doe", rating: 4, comment: "Very elegant, but screen could be brighter." }
    ]
  },
  {
    id: "p3",
    title: "V1 Cyber Knit Sneakers",
    category: "Apparel",
    price: 129.99,
    description: "Extremely lightweight walking shoes made from recycled breathable thread.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    badge: "Trending",
    rating: 5,
    reviews: [
      { username: "Mike J.", rating: 5, comment: "Super comfortable for walking all day long." }
    ]
  },
  {
    id: "p4",
    title: "Lumina Smart Sound Capsule",
    category: "Tech",
    price: 89.99,
    description: "Bluetooth capsule speaker with 360-degree sound projection and colorful glow lights.",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80",
    badge: "",
    rating: 4,
    reviews: []
  },
  {
    id: "p5",
    title: "Carbon Mechanical Keyboard",
    category: "Tech",
    price: 149.99,
    description: "Solid mechanical typing keyboard featuring silent key switches and RGB backlight options.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
    badge: "New",
    rating: 5,
    reviews: [
      { username: "Gamer99", rating: 5, comment: "Best typing click sound ever!" }
    ]
  },
  {
    id: "p6",
    title: "Minimalist Waterproof Backpack",
    category: "Apparel",
    price: 79.99,
    description: "Durable hardshell nylon backpack with a dedicated laptop compartment.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    badge: "",
    rating: 4,
    reviews: []
  }
];

const DEFAULT_USER = {
  name: "Simple Student",
  email: "student@school.edu",
  history: []
};

// ==========================================================================
// 2. STATE VARIABLES
// ==========================================================================
let products = [];
let cart = [];
let user = null;
let orders = [];

let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";
let selectedProductId = null;

// ==========================================================================
// 3. STORAGE SYNC HELPER FUNCTIONS
// ==========================================================================
function initLocalStorage() {
  if (!localStorage.getItem("student_products")) {
    localStorage.setItem("student_products", JSON.stringify(SEED_PRODUCTS));
  }
  if (!localStorage.getItem("student_user")) {
    localStorage.setItem("student_user", JSON.stringify(DEFAULT_USER));
  }
  if (!localStorage.getItem("student_orders")) {
    localStorage.setItem("student_orders", JSON.stringify([]));
  }
  if (!localStorage.getItem("student_cart")) {
    localStorage.setItem("student_cart", JSON.stringify([]));
  }

  products = JSON.parse(localStorage.getItem("student_products"));
  user = JSON.parse(localStorage.getItem("student_user"));
  orders = JSON.parse(localStorage.getItem("student_orders"));
  cart = JSON.parse(localStorage.getItem("student_cart"));
}

function saveToStorage(key) {
  if (key === "products") localStorage.setItem("student_products", JSON.stringify(products));
  if (key === "user") localStorage.setItem("student_user", JSON.stringify(user));
  if (key === "orders") localStorage.setItem("student_orders", JSON.stringify(orders));
  if (key === "cart") localStorage.setItem("student_cart", JSON.stringify(cart));
}

// ==========================================================================
// 4. RENDERING LOGIC
// ==========================================================================

// Renders product cards based on filters, search, and sorting
function renderCatalog() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  // 1. Filter by category
  let list = products;
  if (currentCategory !== "all") {
    list = list.filter(p => p.category === currentCategory);
  }

  // 2. Filter by search input
  if (currentSearch.trim() !== "") {
    const query = currentSearch.toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
  }

  // 3. Apply sorting rules
  if (currentSort === "low-to-high") {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === "high-to-low") {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  } else {
    // Default sorting by ID
    list.sort((a, b) => a.id.localeCompare(b.id));
  }

  // Handle empty catalog state
  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 3rem 0; color: var(--text-muted);">No products found.</p>`;
    return;
  }

  // Loop and render product cards
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    let starString = "";
    for (let i = 0; i < 5; i++) {
      starString += i < Math.round(p.rating) ? "★" : "☆";
    }

    const badgeText = p.badge ? `<span class="card-badge">${p.badge}</span>` : "";

    card.innerHTML = `
      <div class="img-container">
        ${badgeText}
        <img src="${p.image}" alt="${p.title}" class="product-img">
      </div>
      <div class="product-info">
        <span class="card-category">${p.category}</span>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.description}</p>
        <span class="card-rating">${starString} (${p.reviews ? p.reviews.length : 0})</span>
        <div class="card-footer">
          <span class="price">$${p.price.toFixed(2)}</span>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn qv-trigger" data-id="${p.id}">View</button>
            <button class="btn btn-primary add-trigger" data-id="${p.id}">+</button>
          </div>
        </div>
      </div>
    `;

    // Listeners for individual card buttons
    card.querySelector(".qv-trigger").addEventListener("click", () => openQuickView(p.id));
    card.querySelector(".add-trigger").addEventListener("click", () => addToCart(p.id));

    grid.appendChild(card);
  });
}

// Updates shopping cart lists and displays subtotal calculations
function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const countIndicator = document.getElementById("cartCount");
  container.innerHTML = "";

  let totalItemsCount = 0;
  let subtotal = 0;

  cart.forEach(item => {
    const p = products.find(prod => prod.id === item.productId);
    if (!p) return;

    totalItemsCount += item.quantity;
    subtotal += p.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="cart-item-details">
        <div class="cart-item-title">${p.title}</div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">$${(p.price * item.quantity).toFixed(2)}</div>
        <div class="qty-box">
          <button class="btn qty-btn dec-qty" data-id="${p.id}">-</button>
          <span>${item.quantity}</span>
          <button class="btn qty-btn inc-qty" data-id="${p.id}">+</button>
          <button class="btn qty-btn remove-qty" data-id="${p.id}" style="background-color: var(--danger-color); margin-left: auto;">Delete</button>
        </div>
      </div>
    `;

    row.querySelector(".dec-qty").addEventListener("click", () => updateCartQty(p.id, -1));
    row.querySelector(".inc-qty").addEventListener("click", () => updateCartQty(p.id, 1));
    row.querySelector(".remove-qty").addEventListener("click", () => removeFromCart(p.id));

    container.appendChild(row);
  });

  // Update Cart badge header count
  countIndicator.innerText = totalItemsCount;

  // Simple math for cart calculations
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  document.getElementById("subtotalVal").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("taxVal").innerText = `$${tax.toFixed(2)}`;
  document.getElementById("totalVal").innerText = `$${total.toFixed(2)}`;
}

// Renders order history on My Profile page
function renderProfile() {
  document.getElementById("profileName").innerText = user.name;
  document.getElementById("profileEmail").innerText = user.email;

  const historyBox = document.getElementById("profileHistory");
  historyBox.innerHTML = "";

  if (!user.history || user.history.length === 0) {
    historyBox.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted); text-align: center; padding: 1rem 0;">No order logs found.</p>`;
    return;
  }

  user.history.forEach(order => {
    const div = document.createElement("div");
    div.className = "order-log-item";
    
    const itemsSummary = order.items.map(i => `${i.title} (x${i.quantity})`).join(", ");
    
    div.innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: bold; border-bottom: 1px solid var(--border-color); margin-bottom: 0.25rem;">
        <span>${order.id}</span>
        <span style="color: var(--text-muted);">${order.date}</span>
      </div>
      <div style="font-size: 0.85rem;">Items: ${itemsSummary}</div>
      <div style="text-align: right; font-weight: bold; font-size: 0.9rem; margin-top: 0.25rem;">Paid: $${order.total.toFixed(2)}</div>
    `;
    historyBox.appendChild(div);
  });
}

// Renders the Admin lists
function renderAdmin() {
  // Products management listing
  const pList = document.getElementById("adminProductsList");
  pList.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "admin-product-row";
    div.innerHTML = `
      <div class="admin-prod-info">
        <img src="${p.image}" alt="${p.title}">
        <div>
          <div style="font-weight: bold; font-size: 0.9rem;">${p.title}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${p.category} - $${p.price.toFixed(2)}</div>
        </div>
      </div>
      <div style="display: flex; gap: 0.25rem;">
        <button class="btn edit-prod-btn" data-id="${p.id}">Edit</button>
        <button class="btn btn-danger delete-prod-btn" data-id="${p.id}">Delete</button>
      </div>
    `;

    div.querySelector(".edit-prod-btn").addEventListener("click", () => editProduct(p.id));
    div.querySelector(".delete-prod-btn").addEventListener("click", () => deleteProduct(p.id));

    pList.appendChild(div);
  });

  // Placed Orders list
  const oList = document.getElementById("adminOrdersList");
  oList.innerHTML = "";

  if (orders.length === 0) {
    oList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted); text-align: center; padding: 1rem 0;">No session orders placed yet.</p>`;
    return;
  }

  orders.forEach(o => {
    const div = document.createElement("div");
    div.className = "order-log-item";

    const orderSummary = o.items.map(i => `${i.title} (x${i.quantity})`).join(", ");

    div.innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: bold; color: var(--accent-color);">
        <span>${o.id}</span>
        <span style="color: var(--text-muted);">${o.date}</span>
      </div>
      <div style="font-size: 0.85rem; margin-top: 0.25rem;">
        <div><strong>Buyer:</strong> ${o.customerName}</div>
        <div><strong>Items:</strong> ${orderSummary}</div>
      </div>
      <div style="text-align: right; font-weight: bold; margin-top: 0.25rem;">Total Revenue: $${o.total.toFixed(2)}</div>
    `;
    oList.appendChild(div);
  });
}

// ==========================================================================
// 5. EVENT CONTROLLERS
// ==========================================================================

// Add product to cart
function addToCart(productId) {
  const existingItem = cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  saveToStorage("cart");
  renderCart();
}

// Update quantity
function updateCartQty(productId, delta) {
  const item = cart.find(i => i.productId === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveToStorage("cart");
    renderCart();
  }
}

// Remove item from cart completely
function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  saveToStorage("cart");
  renderCart();
}

// Opens Quick View Modal for detailed info
function openQuickView(productId) {
  const p = products.find(prod => prod.id === productId);
  if (!p) return;

  selectedProductId = productId;

  // Set Details
  document.getElementById("qvImg").src = p.image;
  document.getElementById("qvImg").alt = p.title;
  document.getElementById("qvTitle").innerText = p.title;
  document.getElementById("qvCategory").innerText = p.category;
  document.getElementById("qvPrice").innerText = `$${p.price.toFixed(2)}`;
  document.getElementById("qvDesc").innerText = p.description;

  // Set Star rating display
  let starStr = "";
  for (let i = 0; i < 5; i++) {
    starStr += i < Math.round(p.rating) ? "★" : "☆";
  }
  document.getElementById("qvRating").innerText = starStr;

  // Populate Reviews List
  const list = document.getElementById("qvReviewsList");
  list.innerHTML = "";

  if (!p.reviews || p.reviews.length === 0) {
    list.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted);">No reviews written yet.</p>`;
  } else {
    p.reviews.forEach(r => {
      const item = document.createElement("div");
      item.className = "review-item";
      
      let revStars = "";
      for (let i = 0; i < 5; i++) {
        revStars += i < r.rating ? "★" : "☆";
      }

      item.innerHTML = `
        <div class="review-user-row">
          <span>${r.username}</span>
          <span style="color: #f1c40f;">${revStars}</span>
        </div>
        <p class="review-text">${r.comment}</p>
      `;
      list.appendChild(item);
    });
  }

  // Open modal UI
  document.getElementById("quickviewModal").style.display = "flex";
}

// Handle submitting product review
function handleReviewSubmit(e) {
  e.preventDefault();
  const p = products.find(prod => prod.id === selectedProductId);
  if (!p) return;

  const scoreVal = parseInt(document.getElementById("reviewRating").value);
  const commentVal = document.getElementById("reviewComment").value;

  if (commentVal.trim() === "") return;

  const newReview = {
    username: user.name,
    rating: scoreVal,
    comment: commentVal
  };

  if (!p.reviews) p.reviews = [];
  p.reviews.push(newReview);

  // Simple average recalculation
  const totalScore = p.reviews.reduce((sum, r) => sum + r.rating, 0);
  p.rating = totalScore / p.reviews.length;

  saveToStorage("products");
  
  // Clean form and reload views
  document.getElementById("addReviewForm").reset();
  openQuickView(p.id);
  renderCatalog();
}

// Simple Checkout Simulation
function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("checkName").value;
  const address = document.getElementById("checkAddress").value;
  const city = document.getElementById("checkCity").value;
  const zip = document.getElementById("checkZip").value;
  const card = document.getElementById("checkCard").value;

  if (card.length !== 16) {
    alert("Card number must be exactly 16 digits.");
    return;
  }

  // Hide checkout, show simple progress modal
  document.getElementById("checkoutModal").style.display = "none";
  document.getElementById("processingModal").style.display = "flex";

  setTimeout(() => {
    // Hide progress
    document.getElementById("processingModal").style.display = "none";

    // Place Order logic
    executeCheckoutOrder(name, address, city, zip);
  }, 1500);
}

function executeCheckoutOrder(name, address, city, zip) {
  let subtotal = 0;
  const orderItems = cart.map(item => {
    const p = products.find(prod => prod.id === item.productId);
    subtotal += p.price * item.quantity;
    return {
      productId: item.productId,
      title: p.title,
      price: p.price,
      quantity: item.quantity
    };
  });

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
  const dateStr = new Date().toLocaleDateString();

  const newOrder = {
    id: orderId,
    date: dateStr,
    items: orderItems,
    total,
    customerName: name,
    address: `${address}, ${city}, ${zip}`
  };

  // Add to system orders
  orders.push(newOrder);
  saveToStorage("orders");

  // Add to user orders
  if (!user.history) user.history = [];
  user.history.push(newOrder);
  saveToStorage("user");

  // Reset cart array
  cart = [];
  saveToStorage("cart");

  // Set receipt visual details
  document.getElementById("receiptId").innerText = orderId;
  document.getElementById("receiptDate").innerText = dateStr;
  document.getElementById("receiptTotal").innerText = `$${total.toFixed(2)}`;

  const receiptContainer = document.getElementById("receiptItems");
  receiptContainer.innerHTML = "";
  orderItems.forEach(i => {
    const row = document.createElement("div");
    row.className = "receipt-item";
    row.innerHTML = `
      <span>${i.title} (x${i.quantity})</span>
      <span>$${(i.price * i.quantity).toFixed(2)}</span>
    `;
    receiptContainer.appendChild(row);
  });

  // Open confirmation
  document.getElementById("receiptModal").style.display = "flex";
  renderCart();
}

// Admin CRUD functions
function switchAdminPanelTab(tabName) {
  // Tabs active status
  document.getElementById("adminTabManageBtn").classList.toggle("active", tabName === "manage");
  document.getElementById("adminTabOrdersBtn").classList.toggle("active", tabName === "orders");
  document.getElementById("adminTabAddBtn").classList.toggle("active", tabName === "add");

  // Panels active status
  document.getElementById("adminPanelManage").classList.toggle("active", tabName === "manage");
  document.getElementById("adminPanelOrders").classList.toggle("active", tabName === "orders");
  document.getElementById("adminPanelAdd").classList.toggle("active", tabName === "add");
}

function editProduct(productId) {
  const p = products.find(prod => prod.id === productId);
  if (!p) return;

  // Load product fields into Form
  document.getElementById("crudProductId").value = p.id;
  document.getElementById("crudFormTitle").innerText = `Edit: ${p.title}`;
  document.getElementById("crudTitle").value = p.title;
  document.getElementById("crudPrice").value = p.price;
  document.getElementById("crudCategory").value = p.category;
  document.getElementById("crudImg").value = p.image;
  document.getElementById("crudBadge").value = p.badge || "";
  document.getElementById("crudDesc").value = p.description;

  // Move to form tab
  switchAdminPanelTab("add");
}

function deleteProduct(productId) {
  if (confirm("Delete this product from catalog?")) {
    products = products.filter(p => p.id !== productId);
    cart = cart.filter(item => item.productId !== productId);

    saveToStorage("products");
    saveToStorage("cart");

    renderCatalog();
    renderCart();
    renderAdmin();
  }
}

function handleCrudSubmit(e) {
  e.preventDefault();

  const idVal = document.getElementById("crudProductId").value;
  const titleVal = document.getElementById("crudTitle").value;
  const priceVal = parseFloat(document.getElementById("crudPrice").value);
  const catVal = document.getElementById("crudCategory").value;
  const imgVal = document.getElementById("crudImg").value;
  const badgeVal = document.getElementById("crudBadge").value;
  const descVal = document.getElementById("crudDesc").value;

  if (idVal) {
    // Edit mode
    const p = products.find(prod => prod.id === idVal);
    if (p) {
      p.title = titleVal;
      p.price = priceVal;
      p.category = catVal;
      p.image = imgVal;
      p.badge = badgeVal;
      p.description = descVal;
    }
  } else {
    // Add mode
    const newProduct = {
      id: "p_" + Date.now(),
      title: titleVal,
      price: priceVal,
      category: catVal,
      image: imgVal,
      badge: badgeVal,
      description: descVal,
      rating: 5,
      reviews: []
    };
    products.push(newProduct);
  }

  saveToStorage("products");
  resetCrudForm();
  renderCatalog();
  renderAdmin();
  switchAdminPanelTab("manage");
}

function resetCrudForm() {
  document.getElementById("productCrudForm").reset();
  document.getElementById("crudProductId").value = "";
  document.getElementById("crudFormTitle").innerText = "Create Product Record";
}

// ==========================================================================
// 6. INITIALIZATION & WINDOW EVENT BINDINGS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Initialize storage state
  initLocalStorage();

  // Initial UI Render
  renderCatalog();
  renderCart();

  // A. Search Input Handler
  document.getElementById("searchInput").addEventListener("keyup", (e) => {
    currentSearch = e.target.value;
    renderCatalog();
  });

  // B. Category Click Tabs
  document.querySelectorAll("#categoryContainer .cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryContainer .cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-category");
      renderCatalog();
    });
  });

  // C. Sort selection dropdown
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderCatalog();
  });

  // D. Cart drawer toggles
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");

  document.getElementById("cartBtn").addEventListener("click", () => {
    cartDrawer.classList.add("active");
    cartOverlay.style.display = "block";
  });

  const closeCart = () => {
    cartDrawer.classList.remove("active");
    cartOverlay.style.display = "none";
  };
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // E. Quick View Closer
  const qvModal = document.getElementById("quickviewModal");
  const closeQv = () => qvModal.style.display = "none";
  document.getElementById("closeQvBtn").addEventListener("click", closeQv);
  qvModal.addEventListener("click", (e) => {
    if (e.target === qvModal) closeQv();
  });

  // Add review form listener
  document.getElementById("addReviewForm").addEventListener("submit", handleReviewSubmit);

  // Add to cart inside Quick view
  document.getElementById("qvAddToCartBtn").addEventListener("click", () => {
    if (selectedProductId) {
      addToCart(selectedProductId);
      closeQv();
    }
  });

  // F. Checkout buttons flow
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Cart is empty.");
      return;
    }
    closeCart();
    document.getElementById("checkoutModal").style.display = "flex";
  });

  const closeCheckout = () => {
    document.getElementById("checkoutModal").style.display = "none";
  };
  document.getElementById("closeCheckoutBtn").addEventListener("click", closeCheckout);
  document.getElementById("cancelCheckoutBtn").addEventListener("click", closeCheckout);

  // Submit checkout form
  document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

  // G. Receipt close triggers
  const closeReceipt = () => {
    document.getElementById("receiptModal").style.display = "none";
  };
  document.getElementById("closeReceiptBtn").addEventListener("click", closeReceipt);
  document.getElementById("receiptOkBtn").addEventListener("click", closeReceipt);

  // H. Profile modal toggles
  const pModal = document.getElementById("profileModal");
  const closeProfile = () => pModal.style.display = "none";
  document.getElementById("profileBtn").addEventListener("click", () => {
    renderProfile();
    pModal.style.display = "flex";
  });
  document.getElementById("closeProfileBtn").addEventListener("click", closeProfile);
  pModal.addEventListener("click", (e) => {
    if (e.target === pModal) closeProfile();
  });

  // I. Admin modal toggles
  const aModal = document.getElementById("adminModal");
  const closeAdmin = () => aModal.style.display = "none";
  document.getElementById("adminBtn").addEventListener("click", () => {
    renderAdmin();
    switchAdminPanelTab("manage");
    aModal.style.display = "flex";
  });
  document.getElementById("closeAdminBtn").addEventListener("click", closeAdmin);
  
  // Admin tab routing
  document.getElementById("adminTabManageBtn").addEventListener("click", () => switchAdminPanelTab("manage"));
  document.getElementById("adminTabOrdersBtn").addEventListener("click", () => switchAdminPanelTab("orders"));
  document.getElementById("adminTabAddBtn").addEventListener("click", () => switchAdminPanelTab("add"));

  // Admin submit & reset actions
  document.getElementById("productCrudForm").addEventListener("submit", handleCrudSubmit);
  document.getElementById("cancelCrudBtn").addEventListener("click", () => {
    resetCrudForm();
    switchAdminPanelTab("manage");
  });

  // J. Hero cta scroll button binds
  const scrollToCatalog = () => {
    document.getElementById("productGrid").scrollIntoView({ behavior: "smooth" });
  };
  document.getElementById("shopNowBtn").addEventListener("click", scrollToCatalog);
  document.getElementById("logoBtn").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
