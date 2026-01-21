// Shared Billing/Cart Logic

let cart = [];
const TAX_RATE = 0.05;

// DOM Elements (to be initialized on load)
let cartItemsContainer;
let subtotalEl;
let taxEl;
let totalEl;

document.addEventListener('DOMContentLoaded', () => {
    cartItemsContainer = document.querySelector('.flex-1.overflow-y-auto.p-6.space-y-4'); // The container for cart items
    // If not found by class, we might need IDs. Let's assume we'll add IDs or use specific selectors.
    // Ideally, we should add ID='cartItemsContainer' to the HTML.

    // Let's try to find by structure if IDs aren't present yet, or cleaner: Add IDs in the HTML updates.
    // For now, let's use the selectors based on the current structure.
    const summaryContainer = document.querySelector('.p-6.bg-slate-50.border-t.border-slate-200.space-y-4');
    if (summaryContainer) {
        summaryRows = summaryContainer.querySelectorAll('.flex.justify-between');
        if (summaryRows.length >= 3) {
            subtotalEl = summaryRows[0].querySelector('.font-semibold');
            taxEl = summaryRows[1].querySelector('.font-semibold');
            totalEl = summaryRows[2].querySelector('.text-2xl.font-bold');
        }
    }

    // Initial Render
    renderCart();
});

// Add Item to Cart
function addToCart(id, name, price, type) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            type: type, // 'pill', 'bottle', etc. for icon
            quantity: 1
        });
    }

    renderCart();
    showToast(`${name} added to cart!`);
}

// Update Item Quantity
function updateQuantity(id, change) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;

        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1); // Remove item
        }

        renderCart();
    }
}

// Clear Cart
function clearCart() {
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        renderCart();
    }
}

// Render Cart UI
function renderCart() {
    if (!cartItemsContainer) return; // Guard clause

    cartItemsContainer.innerHTML = '';

    let subtotal = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="text-center text-slate-400 py-8">Cart is empty</div>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const cartItemHTML = `
                <div class="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                    <div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <i data-lucide="${item.type === 'pill' ? 'pill' : 'package'}" class="text-blue-600 w-6 h-6"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <h5 class="text-sm font-bold text-slate-900 truncate">${item.name}</h5>
                        <p class="text-xs text-slate-500">$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <button onclick="updateQuantity('${item.id}', -1)"
                            class="w-6 h-6 border border-slate-200 rounded flex items-center justify-center hover:bg-slate-100">-</button>
                        <span class="text-sm font-bold">${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)"
                            class="w-6 h-6 border border-slate-200 rounded flex items-center justify-center hover:bg-slate-100">+</button>
                    </div>
                    <div class="text-right pl-2">
                        <span class="text-sm font-bold text-slate-900">$${itemTotal.toFixed(2)}</span>
                    </div>
                </div>
            `;
            cartItemsContainer.innerHTML += cartItemHTML;
        });
    }

    // Update Icons
    if (window.lucide) lucide.createIcons();

    // Update Totals
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}


// --- New Logic for Invoice Modal ---

function prepareCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add items before checking out.");
        return;
    }

    const invoiceId = Math.floor(1000 + Math.random() * 9000);
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

    document.getElementById('invoiceId').textContent = invoiceId;
    document.getElementById('invoiceDate').textContent = `Date: ${date}`;

    const itemsListContainer = document.getElementById('invoiceItemsList');
    itemsListContainer.innerHTML = '';

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const itemRow = `
            <div class="flex justify-between text-sm">
                <span class="text-slate-800 font-medium">${item.name}</span>
                <div class="flex gap-14">
                    <span>${item.quantity}</span>
                    <span class="font-bold">$${itemTotal.toFixed(2)}</span>
                </div>
            </div>
        `;
        itemsListContainer.innerHTML += itemRow;
    });

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    document.getElementById('invoiceSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('invoiceTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('invoiceTotal').textContent = `$${total.toFixed(2)}`;

    toggleModal('invoicePreviewModal');
}


// Expose functions globally
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.prepareCheckout = prepareCheckout;
