// Mock Data
const mockProducts = [
    {
        id: 1,
        name: 'Premium Basmati Rice',
        vendor: 'Rice Palace',
        price: 450,
        originalPrice: 550,
        rating: 4.5,
        reviews: 234,
        image: 'https://via.placeholder.com/300x300?text=Basmati+Rice',
        badge: '-18%'
    },
    {
        id: 2,
        name: 'Organic Honey',
        vendor: 'Pure Hive',
        price: 380,
        originalPrice: 450,
        rating: 4.8,
        reviews: 156,
        image: 'https://via.placeholder.com/300x300?text=Honey',
        badge: '-15%'
    },
    {
        id: 3,
        name: 'Spice Collection',
        vendor: 'Spice Master',
        price: 320,
        originalPrice: 400,
        rating: 4.3,
        reviews: 89,
        image: 'https://via.placeholder.com/300x300?text=Spices',
        badge: '-20%'
    },
    {
        id: 4,
        name: 'Traditional Masala',
        vendor: 'Masala Hub',
        price: 280,
        originalPrice: 350,
        rating: 4.6,
        reviews: 178,
        image: 'https://via.placeholder.com/300x300?text=Masala',
        badge: '-20%'
    },
    {
        id: 5,
        name: 'Fresh Vegetables',
        vendor: 'Farm Fresh',
        price: 150,
        originalPrice: 200,
        rating: 4.4,
        reviews: 245,
        image: 'https://via.placeholder.com/300x300?text=Vegetables',
        badge: '-25%'
    },
    {
        id: 6,
        name: 'Premium Tea Collection',
        vendor: 'Tea Estate',
        price: 420,
        originalPrice: 550,
        rating: 4.7,
        reviews: 312,
        image: 'https://via.placeholder.com/300x300?text=Tea',
        badge: '-23%'
    },
    {
        id: 7,
        name: 'Pure Olive Oil',
        vendor: 'Oil Premium',
        price: 650,
        originalPrice: 850,
        rating: 4.5,
        reviews: 134,
        image: 'https://via.placeholder.com/300x300?text=Olive+Oil',
        badge: '-23%'
    },
    {
        id: 8,
        name: 'Dry Fruits Mix',
        vendor: 'Nut House',
        price: 890,
        originalPrice: 1200,
        rating: 4.9,
        reviews: 267,
        image: 'https://via.placeholder.com/300x300?text=Dry+Fruits',
        badge: '-25%'
    }
];

const mockVendors = [
    {
        id: 1,
        name: 'Rice Palace',
        rating: 4.5,
        reviews: 1200,
        products: 45,
        followers: 5600,
        logo: '🍚'
    },
    {
        id: 2,
        name: 'Pure Hive',
        rating: 4.8,
        reviews: 890,
        products: 28,
        followers: 3200,
        logo: '🍯'
    },
    {
        id: 3,
        name: 'Spice Master',
        rating: 4.3,
        reviews: 756,
        products: 67,
        followers: 4100,
        logo: '🌶️'
    },
    {
        id: 4,
        name: 'Farm Fresh',
        rating: 4.6,
        reviews: 2100,
        products: 82,
        followers: 7200,
        logo: '🌱'
    }
];

// Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
};

const formatRating = (rating) => {
    return '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadProducts();
    loadVendors();
    setupEventListeners();
});

function initializeApp() {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (user) {
        updateUserMenu();
    }
}

// Product Functions
function loadProducts() {
    const container = $('#featuredProducts');
    if (!container) return;

    container.innerHTML = mockProducts.map(product => createProductCard(product)).join('');
    attachProductEventListeners();
}

function createProductCard(product) {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${discount}% OFF</span>
            </div>
            <div class="product-info">
                <p class="product-vendor">${product.vendor}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${formatRating(product.rating)}</span>
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price">${formatPrice(product.price)}</span>
                    <span class="original-price">${formatPrice(product.originalPrice)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist(${product.id}, event)">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function attachProductEventListeners() {
    $$('.product-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-add-cart') && !e.target.closest('.btn-wishlist')) {
                const productId = this.dataset.productId;
                window.location.href = `product-detail.html?id=${productId}`;
            }
        });
    });
}

function addToCart(productId, name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id: productId, name, price, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} added to cart!`, 'success');
}

function toggleWishlist(productId, event) {
    event.stopPropagation();
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const btn = event.currentTarget;
    
    if (wishlist.includes(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
        btn.classList.remove('active');
    } else {
        wishlist.push(productId);
        btn.classList.add('active');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Vendor Functions
function loadVendors() {
    const container = $('#topVendors');
    if (!container) return;

    container.innerHTML = mockVendors.map(vendor => createVendorCard(vendor)).join('');
}

function createVendorCard(vendor) {
    return `
        <div class="vendor-card">
            <div class="vendor-logo">${vendor.logo}</div>
            <h3 class="vendor-name">${vendor.name}</h3>
            <div class="vendor-rating">
                ${formatRating(vendor.rating)} (${vendor.reviews})
            </div>
            <div class="vendor-stats">
                <div class="vendor-stat">
                    <div class="vendor-stat-value">${vendor.products}</div>
                    <div class="vendor-stat-label">Products</div>
                </div>
                <div class="vendor-stat">
                    <div class="vendor-stat-value">${(vendor.followers / 1000).toFixed(1)}k</div>
                    <div class="vendor-stat-label">Followers</div>
                </div>
            </div>
            <button class="btn-visit-vendor" onclick="visitVendor(${vendor.id})">Visit Store</button>
        </div>
    `;
}

function visitVendor(vendorId) {
    window.location.href = `vendor-detail.html?id=${vendorId}`;
}

// Cart Management
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = $('.cart-count');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// User Menu
function setupEventListeners() {
    const userBtn = $('.user-btn');
    const dropdownMenu = $('.dropdown-menu');
    const menuToggle = $('.menu-toggle');
    const navLinks = $('.nav-links');

    if (userBtn) {
        userBtn.addEventListener('click', () => {
            dropdownMenu.classList.toggle('active');
        });
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.user-menu') && dropdownMenu) {
            dropdownMenu.classList.remove('active');
        }
    });

    // Newsletter form
    const newsletterForm = $('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Thank you for subscribing!', 'success');
            newsletterForm.reset();
        });
    }

    updateCartCount();
}

function updateUserMenu() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.role === 'vendor') {
        const vendorLink = $('.dropdown-menu').querySelector('[href="vendor-dashboard.html"]');
        if (vendorLink) {
            vendorLink.style.display = 'block';
        }
    }
}

// Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Logout
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            window.location.href = 'index.html';
        });
    }
});

// Animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);