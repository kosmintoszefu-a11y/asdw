// Główne zmienne
let cart = JSON.parse(localStorage.getItem('st4rShopCart')) || [];
let currentFilter = 'all';

// Inicjalizacja
document.addEventListener('DOMContentLoaded', function() {
    console.log('ST4R SH0P - Inicjalizacja');
    
    // Renderuj wszystko
    renderProducts();
    renderCategories();
    renderBrands();
    updateCartCount();
    
    // Event listeners
    setupEventListeners();
    
    // Animacje scrollowania
    setTimeout(setupScrollAnimations, 500);
});

// Renderowanie produktów
function renderProducts(filter = 'all') {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Filtruj produkty
    let filteredProducts = [];
    if (filter === 'all') {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(p => p.category === filter);
    }
    
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <i class="fas fa-box-open"></i>
                <h3>Brak produktów w tej kategorii</h3>
                <p>Spróbuj wybrać inną kategorię</p>
                <button class="btn btn-primary" onclick="resetFilter()">Pokaż wszystkie produkty</button>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Tworzenie karty produktu Z PRAWDZIWYMI ZDJĘCIAMI
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    card.dataset.category = product.category;
    
    const hasFlavors = product.flavors && product.flavors.length > 0;
    const productImage = product.image || 'https://images.unsplash.com/photo-1603782928672-0490e6b7b29c?w=400&h=400&fit=crop';
    
    card.innerHTML = `
        ${product.category === 'jednorazowki' ? '<div class="product-badge">Bestseller</div>' : ''}
        <div class="product-image">
            <img src="${productImage}" 
                 alt="${product.name}" 
                 class="product-photo"
                 loading="lazy"
                 onerror="this.src='https://images.unsplash.com/photo-1603782928672-0490e6b7b29c?w=400&h=400&fit=crop'">
            <div class="image-overlay"></div>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-category">${getCategoryName(product.category)}</span>
            <div class="product-brand">
                <img src="${getBrandLogo(product.brand, 'small')}" 
                     alt="${getBrandName(product.brand)}" 
                     class="brand-logo-small"
                     loading="lazy">
                <span class="brand-name-text">${getBrandName(product.brand)}</span>
            </div>
            <div class="product-price">${product.price.toFixed(2)} zł</div>
            
            ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
            
            ${hasFlavors ? `
                <div class="product-flavors">
                    <div class="flavor-title">
                        <i class="fas fa-wine-bottle"></i>
                        Dostępne smaki:
                    </div>
                    <div class="flavors-list" id="flavors-${product.id}">
                        ${product.flavors.map(flavor => `
                            <div class="flavor-tag" data-flavor="${flavor.name}" data-available="${flavor.available}">
                                <i class="flavor-icon ${flavor.available === 'yes' ? 'fas fa-check yes' : 'fas fa-times no'}"></i>
                                ${flavor.name}
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            <div class="product-actions">
                <div class="quantity-selector">
                    <button class="qty-btn minus" data-id="${product.id}">-</button>
                    <input type="text" class="qty-input" id="qty-${product.id}" value="1" readonly>
                    <button class="qty-btn plus" data-id="${product.id}">+</button>
                </div>
                <button class="btn-add-cart" data-id="${product.id}" ${hasFlavors ? 'disabled' : ''}>
                    <i class="fas fa-cart-plus"></i>
                    ${hasFlavors ? 'Wybierz smak' : 'Dodaj do koszyka'}
                </button>
            </div>
        </div>
    `;
    
    // Event listeners dla smaków
    if (hasFlavors) {
        const flavorTags = card.querySelectorAll('.flavor-tag');
        flavorTags.forEach(tag => {
            tag.addEventListener('click', function() {
                const flavor = this.dataset.flavor;
                const available = this.dataset.available;
                
                if (available === 'yes') {
                    // Odznacz inne smaki
                    flavorTags.forEach(t => t.classList.remove('selected'));
                    // Zaznacz ten smak
                    this.classList.add('selected');
                    
                    // Aktywuj przycisk dodania
                    const addButton = card.querySelector('.btn-add-cart');
                    addButton.disabled = false;
                    addButton.innerHTML = '<i class="fas fa-cart-plus"></i> Dodaj do koszyka';
                    
                    // Zapisz wybrany smak
                    product.selectedFlavor = flavor;
                }
            });
        });
    }
    
    // Event listeners dla ilości
    card.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.id;
            const input = document.getElementById(`qty-${productId}`);
            let value = parseInt(input.value);
            
            if (this.classList.contains('plus')) {
                value++;
            } else if (this.classList.contains('minus') && value > 1) {
                value--;
            }
            
            input.value = value;
        });
    });
    
    // Event listener dla dodania do koszyka
    card.querySelector('.btn-add-cart').addEventListener('click', function() {
        const productId = parseInt(this.dataset.id);
        const product = products.find(p => p.id === productId);
        const quantity = parseInt(document.getElementById(`qty-${productId}`).value);
        
        if (product.flavors && product.flavors.length > 0 && !product.selectedFlavor) {
            showNotification('Wybierz smak przed dodaniem do koszyka!', 'warning');
            return;
        }
        
        addToCart(product, quantity, product.selectedFlavor);
    });
    
    return card;
}

// Reset filtra
function resetFilter() {
    currentFilter = 'all';
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === 'all') btn.classList.add('active');
    });
    renderProducts('all');
}

// Renderowanie kategorii
function renderCategories() {
    const container = document.querySelector('.categories-container');
    if (!container) return;
    
    container.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.key}">
            <i class="${category.icon} category-icon"></i>
            <h3 class="category-name">${category.name}</h3>
            <span class="category-count">${category.count} produktów</span>
        </div>
    `).join('');
    
    // Event listeners dla kategorii
    container.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const categoryKey = this.dataset.category;
            currentFilter = categoryKey;
            
            // Aktualizuj przyciski filtrów
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.filter === categoryKey);
            });
            
            // Przewiń do produktów
            const productsSection = document.getElementById('products');
            if (productsSection) {
                window.scrollTo({
                    top: productsSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            // Renderuj produkty
            renderProducts(categoryKey);
        });
    });
}

// Renderowanie marek Z LOGAMI OBRAZKOWYMI
function renderBrands() {
    const container = document.querySelector('.brands-container');
    if (!container) return;
    
    container.innerHTML = brands.map(brand => `
        <div class="brand-card" data-brand="${brand.key}">
            <img src="${brand.logo}" 
                 alt="${brand.name}" 
                 class="brand-logo-img"
                 loading="lazy"
                 onerror="this.src='https://via.placeholder.com/100x100/333333/FFFFFF?text=${brand.name.substring(0,2)}'">
            <span class="brand-name">${brand.name}</span>
        </div>
    `).join('');
    
    // Event listeners dla marek
    container.querySelectorAll('.brand-card').forEach(card => {
        card.addEventListener('click', function() {
            const brandKey = this.dataset.brand;
            const brandProducts = products.filter(p => p.brand === brandKey);
            
            if (brandProducts.length > 0) {
                // Aktualizuj filtry
                currentFilter = 'all';
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.filter === 'all') btn.classList.add('active');
                });
                
                // Renderuj produkty tej marki
                const container = document.getElementById('productsContainer');
                container.innerHTML = '';
                
                brandProducts.forEach(product => {
                    const productCard = createProductCard(product);
                    container.appendChild(productCard);
                });
                
                // Przewiń do produktów
                window.scrollTo({
                    top: document.getElementById('products').offsetTop - 80,
                    behavior: 'smooth'
                });
                
                showNotification(`Pokaż produkty marki ${getBrandName(brandKey)}`, 'info');
            }
        });
    });
}

// Funkcje koszyka Z ZDJĘCIAMI
function addToCart(product, quantity = 1, selectedFlavor = null) {
    const existingItem = cart.find(item => 
        item.id === product.id && item.selectedFlavor === selectedFlavor
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
        showNotification(`${product.name} - zaktualizowano ilość do ${existingItem.quantity}`, 'info');
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            selectedFlavor: selectedFlavor,
            category: product.category,
            brand: product.brand,
            brandName: getBrandName(product.brand),
            image: product.image,
            addedAt: new Date().toISOString()
        });
        showNotification(`${product.name} dodano do koszyka!`, 'success');
    }
    
    updateCart();
    
    // Animacja ikony koszyka
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.classList.add('bounce');
        setTimeout(() => cartIcon.classList.remove('bounce'), 300);
    }
}

function removeFromCart(itemId, flavor = null) {
    const itemIndex = cart.findIndex(item => 
        item.id === itemId && item.selectedFlavor === flavor
    );
    
    if (itemIndex !== -1) {
        const removedItem = cart[itemIndex];
        cart.splice(itemIndex, 1);
        updateCart();
        showNotification(`${removedItem.name} usunięto z koszyka`, 'warning');
    }
}

function updateCart() {
    localStorage.setItem('st4rShopCart', JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = totalItems;
        
        // Animacja pulse
        if (totalItems > 0) {
            countElement.parentElement.querySelector('.pulse-effect').style.display = 'block';
            countElement.style.transform = 'scale(1.2)';
            setTimeout(() => countElement.style.transform = 'scale(1)', 300);
        } else {
            countElement.parentElement.querySelector('.pulse-effect').style.display = 'none';
        }
    }
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const totalElement = document.getElementById('cartTotal');
    
    if (!container || !totalElement) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p>Twój koszyk jest pusty</p>
                <button class="btn btn-primary" onclick="closeCart()">Przeglądaj produkty</button>
            </div>
        `;
        totalElement.textContent = '0.00 zł';
        return;
    }
    
    let total = 0;
    container.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-header">
                <div class="cart-item-image">
                    <img src="${item.image || 'https://images.unsplash.com/photo-1603782928672-0490e6b7b29c?w=100&h=100&fit=crop'}" 
                         alt="${item.name}" 
                         class="cart-item-photo"
                         loading="lazy"
                         onerror="this.src='https://images.unsplash.com/photo-1603782928672-0490e6b7b29c?w=100&h=100&fit=crop'">
                </div>
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    ${item.selectedFlavor ? `<div class="cart-item-flavor">Smak: ${item.selectedFlavor}</div>` : ''}
                    <div class="cart-item-brand">
                        <img src="${getBrandLogo(item.brand, 'small')}" 
                             alt="${item.brandName}" 
                             class="brand-logo-tiny"
                             loading="lazy">
                        <span>${item.brandName}</span>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" data-flavor="${item.selectedFlavor || ''}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-id="${item.id}" data-flavor="${item.selectedFlavor || ''}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}" data-flavor="${item.selectedFlavor || ''}">+</button>
                </div>
                <span class="cart-item-price">${itemTotal.toFixed(2)} zł</span>
            </div>
        `;
        
        container.appendChild(cartItem);
    });
    
    totalElement.textContent = `${total.toFixed(2)} zł`;
    
    // Event listeners w koszyku
    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const flavor = this.dataset.flavor || null;
            removeFromCart(id, flavor);
        });
    });
    
    container.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const flavor = this.dataset.flavor || null;
            const item = cart.find(i => i.id === id && i.selectedFlavor === flavor);
            
            if (item) {
                if (this.classList.contains('plus')) {
                    item.quantity++;
                } else if (this.classList.contains('minus') && item.quantity > 1) {
                    item.quantity--;
                }
                updateCart();
            }
        });
    });
}

// Checkout
function setupCheckoutButton() {
    const checkoutBtn = document.getElementById('goToCheckout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('Koszyk jest pusty! Dodaj produkty przed płatnością.', 'warning');
                return;
            }
            
            // Zapisz koszyk w dwóch miejscach dla bezpieczeństwa
            localStorage.setItem('st4rShopCheckoutCart', JSON.stringify(cart));
            localStorage.setItem('st4rShopCartBackup', JSON.stringify(cart));
            
            console.log('Przechodzę do checkout z', cart.length, 'produktami');
            
            // Przygotuj przycisk
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Przekierowywanie...';
            this.disabled = true;
            
            // Przejdź do checkout
            setTimeout(() => {
                window.location.href = 'checkout.html';
            }, 800);
        });
    }
}

// Event listeners
function setupEventListeners() {
    // Koszyk
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    
    if (cartIcon && cartSidebar && cartOverlay && closeCart) {
        cartIcon.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            renderCartItems();
        });
        
        closeCart.addEventListener('click', closeCartFunction);
        cartOverlay.addEventListener('click', closeCartFunction);
        
        function closeCartFunction() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        window.closeCart = closeCartFunction;
    }
    
    // Checkout
    setupCheckoutButton();
    
    // Filtry
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            currentFilter = filter;
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Animacja
            const container = document.getElementById('productsContainer');
            container.style.opacity = '0.5';
            
            setTimeout(() => {
                renderProducts(filter);
                container.style.opacity = '1';
            }, 300);
        });
    });
    
    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Linki kategorii w footerze
    document.querySelectorAll('.category-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const filter = this.dataset.filter;
            
            currentFilter = filter;
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.filter === filter);
            });
            
            // Przewiń do produktów
            const productsSection = document.getElementById('products');
            if (productsSection) {
                window.scrollTo({
                    top: productsSection.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                setTimeout(() => renderProducts(filter), 500);
            }
        });
    });
    
    // Linki marek w footerze
    document.querySelectorAll('a[data-brand]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const brandKey = this.dataset.brand;
            const brandProducts = products.filter(p => p.brand === brandKey);
            
            if (brandProducts.length > 0) {
                // Resetuj filtry kategorii
                currentFilter = 'all';
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.filter === 'all') btn.classList.add('active');
                });
                
                // Przewiń do produktów
                const productsSection = document.getElementById('products');
                if (productsSection) {
                    window.scrollTo({
                        top: productsSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Renderuj produkty marki
                    setTimeout(() => {
                        const container = document.getElementById('productsContainer');
                        container.innerHTML = '';
                        brandProducts.forEach(product => {
                            const productCard = createProductCard(product);
                            container.appendChild(productCard);
                        });
                        showNotification(`Pokaż produkty marki ${getBrandName(brandKey)}`, 'info');
                    }, 500);
                }
            }
        });
    });
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Powiadomienia
function showNotification(message, type = 'success') {
    // Usuń istniejące powiadomienia
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' :
                 type === 'warning' ? 'fa-exclamation-triangle' :
                 type === 'error' ? 'fa-times-circle' : 'fa-info-circle';
    
    notification.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Animacje scrollowania
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section, .product-card, .category-card, .brand-card').forEach(el => {
        observer.observe(el);
    });
}

// Dodatkowe funkcje pomocnicze
function getBrandLogo(brandKey, size = 'small') {
    const brand = brands.find(b => b.key === brandKey);
    if (!brand) {
        return size === 'small' 
            ? 'https://via.placeholder.com/40x40/333333/FFFFFF?text=?'
            : 'https://via.placeholder.com/100x100/333333/FFFFFF?text=?';
    }
    
    return size === 'small' ? brand.logoSmall : brand.logo;
}

function getBrandName(brandKey) {
    const brand = brands.find(b => b.key === brandKey);
    return brand ? brand.name : brandKey;
}

function getCategoryName(key) {
    const names = {
        'jednorazowki': 'Jednorazówka',
        'boxy': 'Box',
        'liquid': 'Liquid',
        'wklady': 'Wkład'
    };
    return names[key] || key;
}

// Dodaj testowe dane do koszyka dla developmentu
function addTestCartData() {
    if (cart.length === 0 && window.location.href.includes('localhost')) {
        console.log('Dodawanie testowych danych do koszyka...');
        
        // Dodaj kilka testowych produktów
        const testProducts = [
            {
                id: 1,
                name: "Oxva Xlim Pro",
                price: 129.99,
                quantity: 2,
                selectedFlavor: "Mango Lód",
                category: "jednorazowki",
                brand: "oxva",
                brandName: "Oxva",
                image: "https://images.unsplash.com/photo-1603782928672-0490e6b7b29c?w=400&h=400&fit=crop"
            },
            {
                id: 5,
                name: "Liquid Fruity 50ml",
                price: 34.99,
                quantity: 1,
                selectedFlavor: null,
                category: "liquid",
                brand: "blur",
                brandName: "Blur",
                image: "https://images.unsplash.com/photo-1542751110-30375c6c8a1b?w=400&h=400&fit=crop"
            }
        ];
        
        cart.push(...testProducts);
        updateCart();
        showNotification('Załadowano testowe dane do koszyka', 'info');
    }
}

// Uruchom testowe dane po chwili
setTimeout(addTestCartData, 2000);