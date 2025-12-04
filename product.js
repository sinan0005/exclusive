const products = [
    {
        id: 1,
        name: 'Breed Dry Dog Food',
        price: 100,
        rating: 3,
        reviews: 35,
        image: 'image/dogfood.png',
        badge: null,
        colors: [],
        hasCart: false
    },
    {
        id: 2,
        name: 'CANON EOS DSLR Camera',
        price: 360,
        rating: 4,
        reviews: 95,
        image: 'image/dslr.png',
        badge: null,
        colors: [],
        hasCart: true
    },
    {
        id: 3,
        name: 'ASUS FHD Gaming Laptop',
        price: 700,
        rating: 5,
        reviews: 325,
        image: 'image/laptop.png',
        badge: null,
        colors: [],
        hasCart: false
    },
    {
        id: 4,
        name: 'Curology Product Set',
        price: 500,
        rating: 4,
        reviews: 145,
        image: 'image/sell.png',
        badge: null,
        colors: [],
        hasCart: false
    },
    {
        id: 5,
        name: 'Kids Electric Car',
        price: 960,
        rating: 5,
        reviews: 65,
        image: 'image/kidscar.png',
        badge: 'NEW',
        colors: ['#FF0000', '#DC143C'],
        hasCart: false
    },
    {
        id: 6,
        name: 'Jr. Zoom Soccer Cleats',
        price: 1160,
        rating: 4,
        reviews: 35,
        image: 'image/boot.png',
        badge: null,
        colors: ['#FFFF00', '#FF0000'],
        hasCart: false
    },
    {
        id: 7,
        name: 'GP11 Shooter USB Gamepad',
        price: 660,
        rating: 4,
        reviews: 55,
        image: 'image/usbgame.png',
        badge: 'NEW',
        colors: ['#000000', '#FF0000'],
        hasCart: false
    },
    {
        id: 8,
        name: 'Quilted Satin Jacket',
        price: 660,
        rating: 4,
        reviews: 55,
        image: 'image/jacket.png',
        badge: null,
        colors: ['#006400', '#FF0000'],
        hasCart: false
    }
];

const favorites = new Set();


// ⭐ Render Stars
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<span class="star ${i <= rating ? 'filled' : ''}">★</span>`;
    }
    return stars;
}


// ⭐ Render Color Dots (MISSING FUNCTION FIXED)
function renderColorDots(colors) {
    if (!colors || colors.length === 0) return '';

    return `
        <div class="color-options">
            ${colors.map(color => `
                <span class="color-dot" style="background:${color}"></span>
            `).join('')}
        </div>
    `;
}


// ⭐ Enable Color Dot Selection
function enableColorDotSelection() {
    document.querySelectorAll('.color-options').forEach(group => {
        const dots = group.querySelectorAll('.color-dot');

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('selected'));
                dot.classList.add('selected');
            });
        });
    });
}


// ⭐ Render Products
function renderProducts() {
    const grid = document.getElementById('productGrid');

    grid.innerHTML = products.map(product => `
        <div class="product-card">
            ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">

                <div class="product-actions">
                    <button class="action-btn favorite-btn ${favorites.has(product.id) ? 'favorited' : ''}" data-id="${product.id}">
                        <svg viewBox="0 0 24 24" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>

                    <button class="action-btn view-btn">
                        <svg viewBox="0 0 24 24" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </button>
                </div>

                ${product.hasCart ? '<button class="add-to-cart-btn">Add To Cart</button>' : ''}
            </div>

            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>

                <div class="product-price-rating">
                    <span class="price">$${product.price}</span>
                    <div class="rating">
                        ${renderStars(product.rating)}
                        <span class="reviews">(${product.reviews})</span>
                    </div>
                </div>

                ${renderColorDots(product.colors)}
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.favorite-btn').forEach(btn =>
        btn.addEventListener('click', toggleFavorite)
    );

    enableColorDotSelection();
}


// ⭐ Favorite Toggle
function toggleFavorite(e) {
    const btn = e.currentTarget;
    const productId = parseInt(btn.dataset.id);

    if (favorites.has(productId)) {
        favorites.delete(productId);
        btn.classList.remove('favorited');
    } else {
        favorites.add(productId);
        btn.classList.add('favorited');
    }
}


// ⭐ Initialize Page
renderProducts();


// ⭐ View All Products Button
document.querySelector('.view-all-btn').addEventListener('click', () => {
    alert('View All Products clicked!');
});
