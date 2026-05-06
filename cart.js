const PRODUCTS = {
    'chocolate-boost': {
        id: 'chocolate-boost',
        name: 'Chocolate Boost',
        price: 2.50,
        image: 'images/chocolate_boost.jpg',
        description: 'A rich, indulgent morning kick packed with 10g of protein.'
    },
    'classic-honey': {
        id: 'classic-honey',
        name: 'Classic Honey',
        price: 2.50,
        image: 'images/classic_honey.jpg',
        description: 'Naturally sweet & simple. The perfect balance of honey and oats.'
    },
    'oats-and-nuts': {
        id: 'oats-and-nuts',
        name: 'Oats & Nuts',
        price: 2.50,
        image: 'images/oats_and_nuts.jpg',
        description: 'Crunchy, hearty satisfaction with a blend of premium nuts.'
    },
    'peanut-butter': {
        id: 'peanut-butter',
        name: 'Peanut Butter',
        price: 2.50,
        image: 'images/peanut_butter.jpg',
        description: 'Creamy, protein-packed fuel for your active lifestyle.'
    }
};

class CartManager {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('zb-cart')) || [];
        this.updateCartCount();
    }

    addItem(productId, quantity = 1) {
        const product = PRODUCTS[productId];
        if (!product) return;

        const existingItem = this.items.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ ...product, quantity });
        }

        this.save();
        this.updateCartCount();
        this.showNotification(`Added ${product.name} to cart!`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateCartCount();
        if (typeof renderCart === 'function') renderCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, parseInt(quantity));
            this.save();
            this.updateCartCount();
            if (typeof renderCart === 'function') renderCart();
        }
    }

    getButtons() {
        return this.items;
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    save() {
        localStorage.setItem('zb-cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const count = this.items.reduce((total, item) => total + item.quantity, 0);
        const countElements = document.querySelectorAll('.cart-count');
        countElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    showNotification(message) {
        const toast = document.createElement('div');
        toast.className = 'cart-notification';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    clear() {
        this.items = [];
        this.save();
        this.updateCartCount();
    }
}

const cart = new CartManager();
