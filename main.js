// ==================== DATA ====================
        const dishes = [
            {
                id: 1,
                name: "Jollof Rice & Chicken",
                description: "Spiced Nigerian jollof rice served with grilled chicken and pepper sauce",
                price: 9500,
                category: "African",
                image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
                rating: 4.9,
                time: "Avaliable"
            },
            {
                id: 2,
                name: "Egusi Soup & Fufu",
                description: "Rich melon seed soup with assorted meat and fresh fufu",
                price: 8500,
                category: "African",
                image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
                rating: 4.8,
                time: "Available"
            },
            {
                id: 3,
                name: "Suya Bowl",
                description: "Spiced beef suya served with onions, cucumber, and pepper sauce",
                price: 7200,
                category: "African",
                image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
                rating: 4.7,
                time: "Available"
            },
            {
                id: 4,
                name: "Grilled Salmon Steak",
                description: "Atlantic salmon with lemon butter sauce and seasonal vegetables",
                price: 12999,
                category: "Mains",
                image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
                rating: 4.8,
                time: "Available"
            },
            {
                id: 5,
                name: "Classic Margherita Pizza",
                description: "San Marzano tomatoes, fresh mozzarella, basil on wood-fired crust",
                price: 8999,
                category: "Pizza",
                image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
                rating: 4.7,
                time: "Available"
            },
            {
                id: 6,
                name: "Wagyu Beef Burger",
                description: "Premium wagyu patty, brioche bun, caramelized onions, truffle mayo",
                price: 10999,
                category: "Burgers",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
                rating: 4.9,
                time: "Available"
            },
            {
                id: 7,
                name: "Tiramisu Deluxe",
                description: "Classic Italian dessert with mascarpone, espresso, and cocoa powder",
                price: 5500,
                category: "Desserts",
                image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
                rating: 4.8,
                time: "Available"
            },
            {
                id: 8,
                name: "Pad Thai Noodles",
                description: "Rice noodles with shrimp, tofu, peanuts, and tamarind sauce",
                price: 8999,
                category: "Asian",
                image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80",
                rating: 4.6,
                time: "Available"
            }
        ];

        let cart = [];
        let currentSlide = 0;
        let slideInterval;
        let customerData = {};
        let orderTotal = 0;

        function formatCurrency(value) {
            return `₦${value.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        }

        // ==================== SLIDESHOW ====================
        function initSlideshow() {
            slideInterval = setInterval(() => changeSlide(1), 4000);
        }

        function changeSlide(direction) {
            const slides = document.querySelectorAll('.slide');
            const dots = document.querySelectorAll('.slide-dot');
            
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            currentSlide = (currentSlide + direction + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            
            // Reset interval
            clearInterval(slideInterval);
            initSlideshow();
        }

        function goToSlide(index) {
            const slides = document.querySelectorAll('.slide');
            const dots = document.querySelectorAll('.slide-dot');
            
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            
            clearInterval(slideInterval);
            initSlideshow();
        }

        // ==================== MENU ====================
        function renderMenu(category) {
            const grid = document.getElementById('menuGrid');
            const filtered = category === 'All' ? dishes : dishes.filter(d => d.category === category);
            
            grid.innerHTML = filtered.map(dish => `
                <div class="dish-card" data-id="${dish.id}">
                    <div class="dish-img">
                        <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                        <div class="dish-badge">
                            <i class="fas fa-star"></i> ${dish.rating}
                        </div>
                        <div class="dish-time">
                            <i class="fas fa-clock"></i> ${dish.time}
                        </div>
                    </div>
                    <div class="dish-info">
                        <div class="dish-header">
                            <h3>${dish.name}</h3>
                            <span class="dish-price">${formatCurrency(dish.price)}</span>
                        </div>
                        <p class="dish-desc">${dish.description}</p>
                        <button class="add-btn" onclick="addToCart(${dish.id})">
                            <i class="fas fa-plus"></i> Add to Order
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function filterMenu(category) {
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.toggle('active', btn.textContent === category);
            });
            renderMenu(category);
        }

        // ==================== CART ====================
        function addToCart(dishId) {
            const dish = dishes.find(d => d.id === dishId);
            const existing = cart.find(item => item.id === dishId);
            
            if (existing) {
                existing.quantity++;
            } else {
                cart.push({ ...dish, quantity: 1 });
            }
            
            updateCart();
            showToast(`${dish.name} added to cart!`);
        }

        function updateQuantity(dishId, delta) {
            const item = cart.find(i => i.id === dishId);
            if (!item) return;
            
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== dishId);
            }
            updateCart();
        }

        function removeFromCart(dishId) {
            cart = cart.filter(i => i.id !== dishId);
            updateCart();
        }

        function updateCart() {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            orderTotal = total;
            
            document.getElementById('cartCount').textContent = count;
            document.getElementById('cartCount').style.display = count > 0 ? 'flex' : 'none';
            
            const cartItems = document.getElementById('cartItems');
            const cartFooter = document.getElementById('cartFooter');
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="cart-empty">
                        <i class="fas fa-shopping-basket"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartFooter.style.display = 'none';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <span class="cart-item-price">${formatCurrency(item.price)}</span>
                            <div class="cart-item-controls">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <span class="cart-item-qty">${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                                    <i class="fas fa-plus"></i>
                                </button>
                                <button class="remove-item" onclick="removeFromCart(${item.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
                cartFooter.style.display = 'block';
                document.getElementById('cartTotal').textContent = formatCurrency(total);
            }
        }

        function toggleCart() {
            document.getElementById('cartOverlay').classList.toggle('open');
            document.getElementById('cartSidebar').classList.toggle('open');
        }

        // ==================== CHECKOUT ====================
        function openCheckout() {
            toggleCart();
            
            const summary = document.getElementById('checkoutSummary');
            summary.innerHTML = cart.map(item => `
                <div class="summary-item">
                    <span>${item.name} x${item.quantity}</span>
                    <span>${formatCurrency(item.price * item.quantity)}</span>
                </div>
            `).join('');
            
            document.getElementById('checkoutTotal').textContent = formatCurrency(orderTotal);
            openModal('checkoutModal');
        }

        function showAccountDetails(e) {
            e.preventDefault();
            
            customerData = {
                name: document.getElementById('custName').value,
                phone: document.getElementById('custPhone').value,
                email: document.getElementById('custEmail').value,
                address: document.getElementById('custAddress').value,
                notes: document.getElementById('custNotes').value
            };
            
            closeModal('checkoutModal');
            document.getElementById('accountAmount').textContent = formatCurrency(orderTotal);
            openModal('accountModal');
        }

        function confirmPayment() {
            closeModal('accountModal');
            openModal('successModal');
        }

        // ==================== WHATSAPP & EMAIL ====================
        function generateOrderText() {
            const items = cart.map(i => `${i.name} x${i.quantity} (${formatCurrency(i.price * i.quantity)})`).join('\n');
            return `🍽️ *NEW ORDER - SavoryBites*%0A%0A👤 *Customer:* ${customerData.name}%0A📞 *Phone:* ${customerData.phone}%0A📧 *Email:* ${customerData.email}%0A📍 *Address:* ${customerData.address}%0A%0A🛒 *Order Items:*%0A${items}%0A%0A💰 *Total: ${formatCurrency(orderTotal)}*%0A📝 *Notes:* ${customerData.notes || 'None'}%0A%0A✅ Payment Status: PAID`;
        }

        function generateOrderTextPlain() {
            const items = cart.map(i => `${i.name} x${i.quantity} (${formatCurrency(i.price * i.quantity)})`).join('\n');
            return `NEW ORDER - SavoryBites\n\nCustomer: ${customerData.name}\nPhone: ${customerData.phone}\nEmail: ${customerData.email}\nAddress: ${customerData.address}\n\nOrder Items:\n${items}\n\nTotal: ${formatCurrency(orderTotal)}\nNotes: ${customerData.notes || 'None'}\n\nPayment Status: PAID`;
        }

        function sendWhatsApp() {
            // Replace with your actual WhatsApp number (with country code, no +)
            const phoneNumber = "2348100000000";
            const message = generateOrderText();
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
        }

        function sendEmail() {
            // Replace with your actual email
            const email = "orders@savorybites.com";
            const subject = `New Order from ${customerData.name} - ${formatCurrency(orderTotal)}`;
            const body = generateOrderTextPlain();
            window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }

        function finishOrder() {
            closeModal('successModal');
            cart = [];
            updateCart();
            customerData = {};
            document.getElementById('detailsForm').reset();
        }

        // ==================== MODALS ====================
        function openModal(id) {
            document.getElementById(id).classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(id) {
            document.getElementById(id).classList.remove('open');
            document.body.style.overflow = '';
        }

        // ==================== TOAST ====================
        function showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMessage').textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // ==================== INIT ====================
        document.addEventListener('DOMContentLoaded', () => {
            renderMenu('All');
            initSlideshow();
            updateCart();

            // Close modals on escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
                    document.getElementById('cartOverlay').classList.remove('open');
                    document.getElementById('cartSidebar').classList.remove('open');
                    document.body.style.overflow = '';
                }
            });

            // Smooth scroll
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
        });
    