// Luxe Hotel — Food & Dining JS
// EmailJS is initialized in food.html immediately after the SDK loads.
// Do NOT call emailjs.init() here again.

document.addEventListener('DOMContentLoaded', function () {

    // =========================================================
    // EMAILJS — Send order confirmation email
    // Template variables required in your EmailJS template:
    //   {{user_name}}   — customer name
    //   {{user_email}}  — customer email (To address)
    //   {{message}}     — order details body
    // =========================================================
    function sendConfirmationEmail(order) {
        if (typeof emailjs === 'undefined') {
            console.warn('[EmailJS] SDK not loaded — email skipped.');
            return;
        }
        if (!order.email || order.email.indexOf('@') === -1) {
            console.warn('[EmailJS] Invalid or missing email — skipped:', order.email);
            return;
        }

        var params = {
            user_name:  order.customer,
            user_email: order.email,
            message:
                'Your order has been confirmed successfully.\n\n' +
                'Order ID : ' + order.id + '\n' +
                'Item     : ' + order.item + '\n' +
                'Quantity : ' + order.quantity + '\n' +
                'Room     : ' + order.room + '\n' +
                'Total    : $' + order.total + '\n' +
                'Payment  : ' + order.payment + '\n' +
                'Date     : ' + order.date + ' at ' + order.time + '\n\n' +
                'Your order will be delivered in 20-30 minutes.\n' +
                'Thank you for choosing Luxe Hotel!'
        };

        console.log('[EmailJS] Sending confirmation to:', order.email);

        emailjs.send('service_83exz8q', 'template_2vkp34s', params)
            .then(function (res) {
                console.log('[EmailJS] SUCCESS — Status:', res.status, res.text);
            })
            .catch(function (err) {
                console.error('[EmailJS] FAILED — Code:', err.status, '| Text:', err.text || err);
            });
    }

    // ── Preloader ─────────────────────────────────────────────
    var preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.transition = 'opacity 0.25s';
        preloader.style.opacity = '0';
        setTimeout(function () { preloader.style.display = 'none'; }, 280);
    }

    // ── Dark Mode ─────────────────────────────────────────────
    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        var icon = themeToggle.querySelector('i');
        if (localStorage.getItem('luxe-theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (icon) icon.classList.replace('fa-moon', 'fa-sun');
        }
        themeToggle.addEventListener('click', function () {
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('luxe-theme', 'light');
                if (icon) icon.classList.replace('fa-sun', 'fa-moon');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('luxe-theme', 'dark');
                if (icon) icon.classList.replace('fa-moon', 'fa-sun');
            }
        });
    }

    // ── Sticky Header ─────────────────────────────────────────
    var header = document.getElementById('header');
    window.addEventListener('scroll', function () {
        if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // ── Mobile Menu ───────────────────────────────────────────
    var mobileBtn  = document.querySelector('.mobile-menu-btn');
    var nav        = document.querySelector('nav');
    var navOverlay = document.getElementById('nav-overlay');

    function openFoodNav() {
        if (!nav) return;
        nav.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
        if (mobileBtn) mobileBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        document.body.style.overflow = 'hidden';
    }

    function closeFoodNav() {
        if (!nav) return;
        nav.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        if (mobileBtn) mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.style.overflow = '';
    }

    if (mobileBtn) mobileBtn.addEventListener('click', function () {
        nav.classList.contains('active') ? closeFoodNav() : openFoodNav();
    });
    if (navOverlay) navOverlay.addEventListener('click', closeFoodNav);
    document.querySelectorAll('.nav-links a').forEach(function (l) { l.addEventListener('click', closeFoodNav); });

    // ── Hero BG Rotation ──────────────────────────────────────
    var heroBg = document.getElementById('food-hero-bg');
    var heroImages = [
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=70',
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=70',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=70'
    ];
    var heroIdx = 0;
    if (heroBg) {
        setTimeout(function () {
            setInterval(function () {
                heroIdx = (heroIdx + 1) % heroImages.length;
                heroBg.style.transition = 'opacity 1s ease';
                heroBg.style.opacity = '0';
                setTimeout(function () {
                    heroBg.style.backgroundImage = "url('" + heroImages[heroIdx] + "')";
                    heroBg.style.opacity = '1';
                }, 1000);
            }, 5000);
        }, 2000);
    }

    // ── Menu Data ─────────────────────────────────────────────
    var MENU = [
        { id:'f1',  name:'Classic English Breakfast',    cat:'Breakfast', price:25,  rating:4.8, reviews:120, badge:'',        img:'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=480&q=65', desc:'Eggs, bacon, sausages, baked beans, grilled tomatoes, and toast.' },
        { id:'f2',  name:'Avocado Toast & Poached Eggs', cat:'Breakfast', price:18,  rating:4.9, reviews:85,  badge:'Popular', img:'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=480&q=65', desc:'Smashed avocado on sourdough with perfectly poached eggs and chili flakes.' },
        { id:'f3',  name:'Fluffy Pancake Stack',          cat:'Breakfast', price:15,  rating:4.7, reviews:60,  badge:'',        img:'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=480&q=65', desc:'Buttermilk pancakes with maple syrup, fresh berries, and whipped cream.' },
        { id:'f4',  name:'Wagyu Beef Burger',             cat:'Lunch',     price:32,  rating:4.9, reviews:210, badge:'Popular', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=480&q=65', desc:'Premium Wagyu patty, aged cheddar, caramelized onions, and house sauce.' },
        { id:'f5',  name:'Club Sandwich',                 cat:'Lunch',     price:22,  rating:4.6, reviews:95,  badge:'',        img:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=480&q=65', desc:'Triple-decker with turkey, bacon, lettuce, tomato, and mayo.' },
        { id:'f6',  name:'Margherita Pizza',              cat:'Lunch',     price:24,  rating:4.7, reviews:150, badge:'',        img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=480&q=65', desc:'Wood-fired crust, San Marzano tomato sauce, fresh mozzarella, and basil.' },
        { id:'f7',  name:'Grilled Ribeye Steak',          cat:'Dinner',    price:55,  rating:5.0, reviews:320, badge:'Special', img:'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=480&q=65', desc:'12oz prime ribeye, garlic herb butter, asparagus, and mashed potatoes.' },
        { id:'f8',  name:'Seafood Pasta',                 cat:'Dinner',    price:38,  rating:4.8, reviews:175, badge:'',        img:'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=480&q=65', desc:'Linguine with shrimp, mussels, clams in a white wine tomato broth.' },
        { id:'f9',  name:'Chicken Biryani',               cat:'Dinner',    price:28,  rating:4.9, reviews:250, badge:'Popular', img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=480&q=65', desc:'Aromatic basmati rice cooked with tender chicken and authentic spices.' },
        { id:'f10', name:'BBQ Lamb Chops',                cat:'Dinner',    price:48,  rating:4.8, reviews:140, badge:'Special', img:'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=480&q=65', desc:'Slow-marinated lamb chops grilled to perfection with chimichurri sauce.' },
        { id:'f11', name:'Chocolate Lava Cake',           cat:'Desserts',  price:16,  rating:4.9, reviews:300, badge:'Popular', img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=480&q=65', desc:'Warm chocolate cake with a gooey center and vanilla bean ice cream.' },
        { id:'f12', name:'New York Cheesecake',           cat:'Desserts',  price:14,  rating:4.7, reviews:140, badge:'',        img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=480&q=65', desc:'Classic creamy cheesecake with graham cracker crust and berry compote.' },
        { id:'f13', name:'Mango Sorbet',                  cat:'Desserts',  price:10,  rating:4.6, reviews:80,  badge:'',        img:'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=480&q=65', desc:'House-made mango sorbet with a hint of lime and fresh mint.' },
        { id:'f14', name:'Fresh Watermelon Juice',        cat:'Drinks',    price:8,   rating:4.8, reviews:90,  badge:'',        img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=480&q=65', desc:'100% freshly squeezed watermelon juice, chilled and served with mint.' },
        { id:'f15', name:'Artisan Cappuccino',            cat:'Drinks',    price:6,   rating:4.9, reviews:400, badge:'Popular', img:'https://images.unsplash.com/photo-1534687941688-651ccaafbff8?auto=format&fit=crop&w=480&q=65', desc:'Rich espresso with perfectly textured steamed milk and latte art.' },
        { id:'f16', name:'Tropical Smoothie Bowl',        cat:'Drinks',    price:12,  rating:4.7, reviews:65,  badge:'',        img:'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=480&q=65', desc:'Blended mango, pineapple, and coconut topped with granola and fresh fruit.' },
        { id:'f17', name:'Luxe Signature Platter',        cat:'Special',   price:85,  rating:5.0, reviews:180, badge:'Special', img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=480&q=65', desc:'Luxurious assortment of premium cuts, grilled seafood, and seasonal sides.' },
        { id:'f18', name:"Chef's Tasting Menu",           cat:'Special',   price:120, rating:5.0, reviews:95,  badge:'Special', img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=480&q=65', desc:'A 7-course culinary journey curated by Executive Chef Marco Rossi.' }
    ];

    // Refresh cached menu if version changed
    if (!localStorage.getItem('luxe_food_menu') || localStorage.getItem('luxe_food_menu_v') !== '4') {
        localStorage.setItem('luxe_food_menu', JSON.stringify(MENU));
        localStorage.setItem('luxe_food_menu_v', '4');
    }

    // ── Render Cards ──────────────────────────────────────────
    var foodGrid     = document.getElementById('food-grid');
    var noResults    = document.getElementById('no-food-results');
    var resultsCount = document.getElementById('food-results-count');

    function stars(r) {
        var out = '';
        var f = Math.floor(r), h = (r % 1 >= 0.5) ? 1 : 0, e = 5 - f - h;
        for (var i = 0; i < f; i++) out += '<i class="fa-solid fa-star"></i>';
        if (h) out += '<i class="fa-solid fa-star-half-stroke"></i>';
        for (var j = 0; j < e; j++) out += '<i class="fa-regular fa-star"></i>';
        return out;
    }

    function renderMenu(items) {
        if (!foodGrid) return;
        if (items.length === 0) {
            foodGrid.innerHTML = '';
            if (noResults) noResults.style.display = 'block';
            if (resultsCount) resultsCount.textContent = '0 dishes found';
            return;
        }
        if (noResults) noResults.style.display = 'none';
        if (resultsCount) resultsCount.textContent = 'Showing ' + items.length + ' dish' + (items.length !== 1 ? 'es' : '');

        var html = '';
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            var badge = '';
            if (item.badge === 'Special') badge = '<span class="food-badge special">Chef\'s Special</span>';
            else if (item.badge === 'Popular') badge = '<span class="food-badge popular">Popular</span>';

            html += '<div class="food-card" style="opacity:0;transform:translateY(18px);transition:opacity 0.3s ease ' + (i * 0.04) + 's,transform 0.3s ease ' + (i * 0.04) + 's;">'
                + '<div class="food-img-wrap">'
                +   '<img src="' + item.img + '" alt="' + item.name + '" loading="lazy" width="480" height="280">'
                +   badge
                + '</div>'
                + '<div class="food-info">'
                +   '<div class="food-top"><h3>' + item.name + '</h3><span class="food-price">$' + item.price + '</span></div>'
                +   '<p class="food-desc">' + item.desc + '</p>'
                +   '<div class="food-meta">'
                +     '<span class="food-rating">' + stars(item.rating) + ' <small>(' + item.reviews + ')</small></span>'
                +     '<span class="food-cat-tag">' + item.cat + '</span>'
                +   '</div>'
                +   '<button class="btn-primary btn-order" data-id="' + item.id + '">'
                +     '<i class="fa-solid fa-cart-plus"></i> Order Now'
                +   '</button>'
                + '</div>'
                + '</div>';
        }
        foodGrid.innerHTML = html;

        setTimeout(function () {
            var cards = foodGrid.querySelectorAll('.food-card');
            for (var k = 0; k < cards.length; k++) {
                cards[k].style.opacity = '1';
                cards[k].style.transform = 'translateY(0)';
            }
        }, 20);
    }

    if (foodGrid) {
        foodGrid.addEventListener('click', function (e) {
            var btn = e.target.closest('.btn-order');
            if (btn) openOrderModal(btn.getAttribute('data-id'));
        });
    }

    renderMenu(MENU);

    // ── Filter & Search ───────────────────────────────────────
    var activeCat   = 'all';
    var searchQuery = '';
    var sortMode    = 'default';
    var searchTimer = null;

    function getFiltered() {
        var items = MENU.filter(function (item) {
            var matchCat    = (activeCat === 'all') || (item.cat === activeCat);
            var matchSearch = !searchQuery
                || item.name.toLowerCase().indexOf(searchQuery) !== -1
                || item.desc.toLowerCase().indexOf(searchQuery) !== -1
                || item.cat.toLowerCase().indexOf(searchQuery) !== -1;
            return matchCat && matchSearch;
        });
        if (sortMode === 'price-asc')  items.sort(function (a, b) { return a.price - b.price; });
        if (sortMode === 'price-desc') items.sort(function (a, b) { return b.price - a.price; });
        if (sortMode === 'rating')     items.sort(function (a, b) { return b.rating - a.rating; });
        return items;
    }

    var filterBtns = document.querySelectorAll('#food-categories .filter-btn');
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            activeCat = btn.getAttribute('data-category');
            renderMenu(getFiltered());
        });
    });

    var searchInput = document.getElementById('food-search');
    var searchClear = document.getElementById('food-search-clear');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function () {
                searchQuery = searchInput.value.toLowerCase().trim();
                if (searchClear) searchClear.style.display = searchQuery ? 'block' : 'none';
                renderMenu(getFiltered());
            }, 220);
        });
    }
    if (searchClear) {
        searchClear.addEventListener('click', function () {
            if (searchInput) searchInput.value = '';
            searchQuery = '';
            searchClear.style.display = 'none';
            renderMenu(getFiltered());
        });
    }

    var sortSelect = document.getElementById('food-sort');
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            sortMode = sortSelect.value;
            renderMenu(getFiltered());
        });
    }

    // ── Order Modal ───────────────────────────────────────────
    var orderModal    = document.getElementById('order-modal');
    var closeOrderBtn = document.getElementById('close-order-modal');
    var orderForm     = document.getElementById('food-order-form');
    var qtyInput      = document.getElementById('order-qty');
    var qtyMinus      = document.getElementById('qty-minus');
    var qtyPlus       = document.getElementById('qty-plus');
    var selectedItem  = null;

    function openOrderModal(itemId) {
        selectedItem = null;
        for (var i = 0; i < MENU.length; i++) {
            if (MENU[i].id === itemId) { selectedItem = MENU[i]; break; }
        }
        if (!selectedItem || !orderModal) return;

        var preview = document.getElementById('order-item-preview');
        if (preview) {
            preview.innerHTML =
                '<img src="' + selectedItem.img + '" alt="' + selectedItem.name + '" width="60" height="60" style="border-radius:8px;object-fit:cover;flex-shrink:0;">'
                + '<div>'
                +   '<h4 style="margin:0 0 4px;">' + selectedItem.name + '</h4>'
                +   '<span class="food-price">$' + selectedItem.price + '</span>'
                +   '<small style="display:block;color:var(--text-light);">' + selectedItem.cat + '</small>'
                + '</div>';
        }

        var headerImg = document.getElementById('modal-header-img');
        if (headerImg) headerImg.style.backgroundImage = "url('" + selectedItem.img + "')";

        var foodIdInput = document.getElementById('order-food-id');
        if (foodIdInput) foodIdInput.value = selectedItem.id;
        if (qtyInput) qtyInput.value = 1;
        updateSummary();

        orderModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function updateSummary() {
        if (!selectedItem) return;
        var qty = parseInt(qtyInput ? qtyInput.value : 1) || 1;
        var t   = selectedItem.price * qty;
        var u   = document.getElementById('ops-unit-price');
        var q   = document.getElementById('ops-qty');
        var tot = document.getElementById('ops-total');
        if (u)   u.textContent   = '$' + selectedItem.price;
        if (q)   q.textContent   = 'x' + qty;
        if (tot) tot.textContent = '$' + t;
    }

    if (qtyMinus) qtyMinus.addEventListener('click', function () {
        if (parseInt(qtyInput.value) > 1) { qtyInput.value--; updateSummary(); }
    });
    if (qtyPlus) qtyPlus.addEventListener('click', function () {
        if (parseInt(qtyInput.value) < 20) { qtyInput.value++; updateSummary(); }
    });

    function closeOrderModal() {
        if (orderModal) orderModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeOrderBtn) closeOrderBtn.addEventListener('click', closeOrderModal);
    if (orderModal) orderModal.addEventListener('click', function (e) {
        if (e.target === orderModal) closeOrderModal();
    });

    // ── Form Validation & Submit ──────────────────────────────
    function setErr(id, msg) {
        var el = document.getElementById(id);
        if (el) { el.textContent = msg; el.style.display = msg ? 'block' : 'none'; }
    }

    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name  = (document.getElementById('order-name')  || {}).value || '';
            var room  = (document.getElementById('order-room')  || {}).value || '';
            var email = (document.getElementById('order-email') || {}).value || '';
            var phone = (document.getElementById('order-phone') || {}).value || '';
            var notes = (document.getElementById('order-notes') || {}).value || '';
            var payEl = document.querySelector('input[name="payment"]:checked');
            var pay   = payEl ? payEl.value : 'Room Charge';
            var qty   = parseInt(qtyInput ? qtyInput.value : 1) || 1;

            name  = name.trim();
            room  = room.trim();
            email = email.trim();
            phone = phone.trim();
            notes = notes.trim();

            // Clear errors
            setErr('err-name',  '');
            setErr('err-room',  '');
            setErr('err-email', '');
            setErr('err-phone', '');

            // Validate
            var ok = true;
            if (!name)  { setErr('err-name',  'Name is required.');         ok = false; }
            if (!room)  { setErr('err-room',  'Room number is required.');   ok = false; }
            if (!email) { setErr('err-email', 'Email address is required.'); ok = false; }
            if (!phone) { setErr('err-phone', 'Phone is required.');         ok = false; }
            if (!ok || !selectedItem) return;

            var total   = selectedItem.price * qty;
            var orderId = '#FD-' + Math.floor(1000 + Math.random() * 9000);
            var now     = new Date();

            var order = {
                id:       orderId,
                customer: name,
                email:    email,
                room:     room,
                phone:    phone,
                item:     selectedItem.name,
                itemId:   selectedItem.id,
                quantity: qty,
                total:    total,
                payment:  pay,
                notes:    notes,
                status:   'Pending',
                date:     now.toISOString().split('T')[0],
                time:     now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            // Save to localStorage — admin dashboard reads from here
            var orders = JSON.parse(localStorage.getItem('luxe_food_orders') || '[]');
            orders.push(order);
            localStorage.setItem('luxe_food_orders', JSON.stringify(orders));

            // Send confirmation email via EmailJS
            sendConfirmationEmail(order);

            closeOrderModal();
            orderForm.reset();
            showSuccessModal(order);
        });
    }

    // ── Success Modal ─────────────────────────────────────────
    var successModal    = document.getElementById('order-success-modal');
    var closeSuccessBtn = document.getElementById('close-success-btn');

    function showSuccessModal(order) {
        var det = document.getElementById('success-details');
        if (det) {
            det.innerHTML =
                '<div class="success-row"><span>Order ID</span><strong>' + order.id + '</strong></div>'
                + '<div class="success-row"><span>Item</span><strong>' + order.item + '</strong></div>'
                + '<div class="success-row"><span>Qty</span><strong>' + order.quantity + '</strong></div>'
                + '<div class="success-row"><span>Room</span><strong>' + order.room + '</strong></div>'
                + '<div class="success-row"><span>Email</span><strong>' + (order.email || 'N/A') + '</strong></div>'
                + '<div class="success-row"><span>Total</span><strong style="color:var(--primary-color)">$' + order.total + '</strong></div>'
                + '<div class="success-row"><span>Payment</span><strong>' + order.payment + '</strong></div>';
        }
        if (successModal) {
            successModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    function closeSuccessModal() {
        if (successModal) { successModal.style.display = 'none'; document.body.style.overflow = ''; }
    }

    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeSuccessModal);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeOrderModal(); closeSuccessModal(); }
    });

    // ── Cart Sidebar ──────────────────────────────────────────
    var cartSidebar  = document.getElementById('cart-sidebar');
    var cartBackdrop = document.getElementById('cart-backdrop');
    var cartOpenBtn  = document.getElementById('cart-open-btn');
    var cartCloseBtn = document.getElementById('cart-close-btn');
    var cartCountEl  = document.getElementById('cart-count');
    var cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');

    function saveCart() { localStorage.setItem('luxe_cart', JSON.stringify(cart)); }

    function updateCartUI() {
        var count = 0, total = 0;
        for (var i = 0; i < cart.length; i++) { count += cart[i].qty; total += cart[i].price * cart[i].qty; }
        if (cartCountEl) cartCountEl.textContent = count;

        var itemsEl  = document.getElementById('cart-items');
        var emptyEl  = document.getElementById('cart-empty');
        var footerEl = document.getElementById('cart-footer');
        var totalEl  = document.getElementById('cart-total');
        if (!itemsEl) return;

        if (cart.length === 0) {
            itemsEl.innerHTML = '';
            if (emptyEl) { emptyEl.style.display = 'flex'; itemsEl.appendChild(emptyEl); }
            if (footerEl) footerEl.style.display = 'none';
        } else {
            itemsEl.innerHTML = '';
            for (var j = 0; j < cart.length; j++) {
                var ci = cart[j];
                var el = document.createElement('div');
                el.className = 'cart-item';
                el.innerHTML =
                    '<img src="' + ci.img + '" alt="' + ci.name + '" width="50" height="50" style="border-radius:6px;object-fit:cover;flex-shrink:0;">'
                    + '<div style="flex:1;min-width:0;">'
                    +   '<strong style="display:block;font-size:0.9rem;">' + ci.name + '</strong>'
                    +   '<span style="font-size:0.8rem;color:var(--text-light);">$' + ci.price + ' x ' + ci.qty + '</span>'
                    + '</div>'
                    + '<button class="cart-remove-btn" data-idx="' + j + '" style="background:none;border:none;color:var(--text-light);cursor:pointer;padding:4px;"><i class="fa-solid fa-xmark"></i></button>';
                itemsEl.appendChild(el);
            }
            itemsEl.querySelectorAll('.cart-remove-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    cart.splice(parseInt(btn.getAttribute('data-idx')), 1);
                    saveCart(); updateCartUI();
                });
            });
            if (footerEl) footerEl.style.display = 'block';
            if (totalEl)  totalEl.textContent = '$' + total;
        }
    }

    updateCartUI();

    function openCart()  { if (cartSidebar) cartSidebar.classList.add('open'); if (cartBackdrop) cartBackdrop.classList.add('open'); }
    function closeCart() { if (cartSidebar) cartSidebar.classList.remove('open'); if (cartBackdrop) cartBackdrop.classList.remove('open'); }

    if (cartOpenBtn)  cartOpenBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

    var checkoutBtn = document.getElementById('cart-checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function () {
            if (cart.length === 0) return;
            closeCart();
            openOrderModal(cart[0].id);
        });
    }

    // ── Custom Cursor (desktop only) ──────────────────────────
    var dot     = document.querySelector('[data-cursor-dot]');
    var outline = document.querySelector('[data-cursor-outline]');
    if (dot && outline && window.matchMedia('(pointer:fine)').matches) {
        window.addEventListener('mousemove', function (e) {
            dot.style.left = e.clientX + 'px';
            dot.style.top  = e.clientY + 'px';
            outline.animate({ left: e.clientX + 'px', top: e.clientY + 'px' }, { duration: 400, fill: 'forwards' });
        }, { passive: true });
    }

}); // end DOMContentLoaded
