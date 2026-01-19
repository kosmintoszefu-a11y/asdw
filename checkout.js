// Checkout - główny plik
let checkoutCart = [];
let discordWebhookURL = 'https://discord.com/api/webhooks/123456789/ABC123'; // Tu wstaw swój webhook

// Inicjalizacja
document.addEventListener('DOMContentLoaded', function() {
    console.log('Checkout - inicjalizacja');
    
    // Załaduj koszyk
    loadCartFromStorage();
    
    // Event listeners
    setupEventListeners();
    
    // Animacja pojawienia
    setTimeout(() => {
        document.querySelector('.checkout-container').style.opacity = '1';
    }, 100);
});

// Załaduj koszyk z localStorage
function loadCartFromStorage() {
    console.log('Ładowanie koszyka...');
    
    // Sprawdź kilka możliwych kluczy
    const cartData = localStorage.getItem('st4rShopCheckoutCart') || 
                    localStorage.getItem('st4rShopCart') ||
                    localStorage.getItem('st4rShopCartBackup');
    
    if (cartData) {
        try {
            checkoutCart = JSON.parse(cartData);
            console.log('Wczytano koszyk:', checkoutCart.length, 'produktów');
            
            if (checkoutCart.length === 0) {
                showEmptyCartMessage();
            } else {
                renderCheckoutItems();
                calculateTotals();
            }
        } catch (error) {
            console.error('Błąd parsowania koszyka:', error);
            showEmptyCartMessage();
        }
    } else {
        console.warn('Brak koszyka w localStorage');
        showEmptyCartMessage();
    }
}

// Pokaż komunikat o pustym koszyku
function showEmptyCartMessage() {
    const container = document.getElementById('checkoutItems');
    if (!container) return;
    
    container.innerHTML = `
        <div class="empty-checkout">
            <i class="fas fa-shopping-cart"></i>
            <h3>Twój koszyk jest pusty</h3>
            <p>Dodaj produkty przed przejściem do płatności</p>
            <a href="index.html" class="btn btn-primary">
                <i class="fas fa-arrow-left"></i> Wróć do sklepu
            </a>
        </div>
    `;
    
    // Wyłącz formularz
    const submitBtn = document.getElementById('submitOrder');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-ban"></i> Koszyk pusty';
    }
}

// Renderuj produkty w checkout
function renderCheckoutItems() {
    const container = document.getElementById('checkoutItems');
    if (!container) return;
    
    container.innerHTML = '';
    
    checkoutCart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'checkout-item';
        itemElement.innerHTML = `
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.name}</div>
                ${item.selectedFlavor ? `<div class="checkout-item-flavor">Smak: ${item.selectedFlavor}</div>` : ''}
                <div class="checkout-item-meta">
                    <i class="fas fa-box"></i>
                    <span>${getCategoryName(item.category)} • ${item.brand}</span>
                    <span class="checkout-item-quantity">${item.quantity} szt.</span>
                </div>
            </div>
            <div class="checkout-item-price">${(item.price * item.quantity).toFixed(2)} zł</div>
        `;
        container.appendChild(itemElement);
    });
}

// Oblicz sumy
function calculateTotals() {
    const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 14.99;
    const grandTotal = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `${subtotal.toFixed(2)} zł`;
    document.getElementById('grandTotal').textContent = `${grandTotal.toFixed(2)} zł`;
    
    return { subtotal, shipping, grandTotal };
}

// Event listeners
function setupEventListeners() {
    // Formularz
    const form = document.getElementById('checkoutForm');
    if (form) {
        form.addEventListener('submit', handleOrderSubmit);
    }
}

// Obsługa formularza
async function handleOrderSubmit(e) {
    e.preventDefault();
    
    // Sprawdź czy koszyk nie jest pusty
    if (checkoutCart.length === 0) {
        showCheckoutNotification('Twój koszyk jest pusty!', 'error');
        return;
    }
    
    // Pobierz dane z formularza
    const formData = new FormData(e.target);
    const orderData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        parcelLocker: formData.get('parcelLocker'),
        notes: formData.get('notes') || 'Brak uwag',
        payment: formData.get('payment'),
        terms: formData.get('terms') === 'on'
    };
    
    // Walidacja
    if (!validateOrderData(orderData)) {
        return;
    }
    
    // Przygotuj przycisk
    const submitBtn = document.getElementById('submitOrder');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Przetwarzanie...';
    
    try {
        // Przygotuj szczegóły zamówienia
        const totals = calculateTotals();
        const orderDetails = prepareOrderDetails(orderData, totals);
        
        console.log('Wysyłanie zamówienia:', orderDetails);
        
        // Wyślij na Discord (lub symuluj)
        const success = await sendOrderToDiscord(orderDetails);
        
        if (success) {
            console.log('Zamówienie wysłane!');
            
            // Pokaż potwierdzenie
            showConfirmationModal(orderDetails);
            
            // Wyczyść koszyk
            localStorage.removeItem('st4rShopCart');
            localStorage.removeItem('st4rShopCheckoutCart');
            localStorage.removeItem('st4rShopCartBackup');
        } else {
            throw new Error('Błąd wysyłania zamówienia');
        }
    } catch (error) {
        console.error('Błąd zamówienia:', error);
        showCheckoutNotification('Wystąpił błąd. Spróbuj ponownie.', 'error');
        
        // Przywróć przycisk
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Walidacja danych
function validateOrderData(data) {
    // Sprawdź wymagane pola
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'parcelLocker'];
    for (const field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            showCheckoutNotification('Wypełnij wszystkie wymagane pola', 'error');
            return false;
        }
    }
    
    // Walidacja email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showCheckoutNotification('Podaj poprawny email', 'error');
        return false;
    }
    
    // Walidacja telefonu
    const phoneRegex = /^[0-9]{9}$/;
    const cleanPhone = data.phone.replace(/\D/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        showCheckoutNotification('Podaj poprawny numer (9 cyfr)', 'error');
        return false;
    }
    
    // Paczkomat
    if (data.parcelLocker.length < 3) {
        showCheckoutNotification('Podaj poprawny paczkomat', 'error');
        return false;
    }
    
    // Checkbox
    if (!data.terms) {
        showCheckoutNotification('Zaakceptuj regulamin', 'error');
        return false;
    }
    
    return true;
}

// Przygotuj szczegóły zamówienia
function prepareOrderDetails(orderData, totals) {
    const now = new Date();
    const orderDate = now.toLocaleString('pl-PL');
    const orderNumber = 'ST4R' + Date.now().toString().slice(-8);
    
    // Lista produktów
    const productsList = checkoutCart.map(item => {
        return `• ${item.quantity}x ${item.name}${item.selectedFlavor ? ` (${item.selectedFlavor})` : ''} - ${(item.price * item.quantity).toFixed(2)} zł`;
    }).join('\n');
    
    return {
        orderNumber: orderNumber,
        timestamp: orderDate,
        customer: `${orderData.firstName} ${orderData.lastName}`,
        email: orderData.email,
        phone: orderData.phone,
        parcelLocker: orderData.parcelLocker.toUpperCase(),
        notes: orderData.notes,
        payment: orderData.payment,
        products: productsList,
        subtotal: totals.subtotal.toFixed(2),
        shipping: totals.shipping.toFixed(2),
        total: totals.grandTotal.toFixed(2)
    };
}

// Wyślij na Discord
async function sendOrderToDiscord(orderDetails) {
    // Jeśli nie ma webhooka, symuluj sukces
    if (!discordWebhookURL || discordWebhookURL.includes('123456789')) {
        console.log('Symulacja wysyłania na Discord');
        await new Promise(resolve => setTimeout(resolve, 1500));
        return true;
    }
    
    try {
        const discordMessage = {
            embeds: [{
                title: "🛒 NOWE ZAMÓWIENIE ST4R SH0P",
                color: 16766720,
                timestamp: new Date().toISOString(),
                fields: [
                    {
                        name: "📦 Dane odbiorcy",
                        value: `**Imię i nazwisko:** ${orderDetails.customer}\n**Email:** ${orderDetails.email}\n**Telefon:** ${orderDetails.phone}\n**Paczkomat:** ${orderDetails.parcelLocker}\n**Numer zamówienia:** ${orderDetails.orderNumber}`,
                        inline: false
                    },
                    {
                        name: "💰 Płatność",
                        value: `**Metoda:** ${orderDetails.payment}\n**Uwagi:** ${orderDetails.notes}`,
                        inline: false
                    },
                    {
                        name: "🛍️ Produkty",
                        value: orderDetails.products,
                        inline: false
                    },
                    {
                        name: "🧾 Podsumowanie",
                        value: `**Suma produktów:** ${orderDetails.subtotal} zł\n**Dostawa:** ${orderDetails.shipping} zł\n**ŁĄCZNIE:** ${orderDetails.total} zł`,
                        inline: false
                    }
                ],
                footer: {
                    text: `Zamówienie złożono: ${orderDetails.timestamp}`
                }
            }]
        };
        
        const response = await fetch(discordWebhookURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(discordMessage)
        });
        
        return response.ok;
    } catch (error) {
        console.error('Błąd Discord:', error);
        return false;
    }
}

// Pokaż modal potwierdzenia
function showConfirmationModal(orderDetails) {
    const modal = document.getElementById('confirmationModal');
    const message = document.getElementById('confirmationMessage');
    const details = document.getElementById('orderDetails');
    
    if (!modal || !message || !details) return;
    
    message.innerHTML = `
        Twoje zamówienie zostało pomyślnie złożone!<br>
        <strong>Numer zamówienia:</strong> ${orderDetails.orderNumber}
    `;
    
    details.innerHTML = `
        <div class="order-detail">
            <strong><i class="fas fa-user"></i> Odbiorca:</strong> ${orderDetails.customer}
        </div>
        <div class="order-detail">
            <strong><i class="fas fa-envelope"></i> Email:</strong> ${orderDetails.email}
        </div>
        <div class="order-detail">
            <strong><i class="fas fa-phone"></i> Telefon:</strong> ${orderDetails.phone}
        </div>
        <div class="order-detail">
            <strong><i class="fas fa-box"></i> Paczkomat:</strong> ${orderDetails.parcelLocker}
        </div>
        <div class="order-detail">
            <strong><i class="fas fa-credit-card"></i> Płatność:</strong> ${orderDetails.payment}
        </div>
        <div class="order-detail">
            <strong><i class="fas fa-receipt"></i> Kwota:</strong> ${orderDetails.total} zł
        </div>
        <div class="order-detail">
            <strong><i class="fas fa-clock"></i> Data:</strong> ${orderDetails.timestamp}
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Powiadomienia w checkout
function showCheckoutNotification(message, type = 'info') {
    // Usuń istniejące
    document.querySelectorAll('.checkout-notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `checkout-notification ${type}`;
    
    const icon = type === 'error' ? 'exclamation-circle' : 
                type === 'success' ? 'check-circle' : 'info-circle';
    
    notification.innerHTML = `<i class="fas fa-${icon}"></i> ${message}`;
    
    const form = document.querySelector('.checkout-form');
    if (form) {
        form.insertBefore(notification, form.firstChild);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Helper function
function getCategoryName(key) {
    const names = {
        'jednorazowki': 'Jednorazówka',
        'boxy': 'Box',
        'liquid': 'Liquid',
        'wkłady': 'Wkład'
    };
    return names[key] || key;
}

// Dodaj testowe dane dla developmentu
function addTestData() {
    if (checkoutCart.length === 0 && window.location.href.includes('localhost')) {
        console.log('Dodaję testowe dane...');
        checkoutCart = [
            {
                id: 1,
                name: "Oxva Xlim Pro",
                price: 129.99,
                quantity: 2,
                selectedFlavor: "Mango Lód",
                category: "jednorazowki",
                brand: "Oxva"
            },
            {
                id: 5,
                name: "Liquid Fruity 50ml",
                price: 34.99,
                quantity: 1,
                selectedFlavor: null,
                category: "liquid",
                brand: "Blur"
            }
        ];
        
        localStorage.setItem('st4rShopCheckoutCart', JSON.stringify(checkoutCart));
        renderCheckoutItems();
        calculateTotals();
        showCheckoutNotification('Załadowano testowe dane', 'info');
    }
}

// Wczytaj testowe dane po chwili
setTimeout(addTestData, 2000);