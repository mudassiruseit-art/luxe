// Luxe Hotel — Admin Dashboard JS
document.addEventListener('DOMContentLoaded', function () {

    // ── 1. FIREBASE AUTH GUARD ─────────────────────────────────
    if (typeof firebase === 'undefined' || !window.auth) {
        window.location.replace('login.html');
        return;
    }

    window.auth.onAuthStateChanged(function (user) {
        if (!user) {
            window.location.replace('login.html');
        } else {
            document.body.style.opacity = '1';
            var emailEl = document.getElementById('admin-email-display');
            if (emailEl) emailEl.textContent = user.email;
        }
    });

    // ── 2. LOGOUT ──────────────────────────────────────────────
    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.auth.signOut().then(function () {
                window.location.replace('login.html');
            }).catch(function () {
                window.location.replace('login.html');
            });
        });
    }

    // ── 3. PRELOADER ───────────────────────────────────────────
    var preloader = document.getElementById('preloader');
    window.addEventListener('load', function () {
        setTimeout(function () {
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(function () { preloader.style.display = 'none'; }, 500);
            }
        }, 600);
    });

    // ── 4. CUSTOM CURSOR ───────────────────────────────────────
    var cursorDot     = document.querySelector('[data-cursor-dot]');
    var cursorOutline = document.querySelector('[data-cursor-outline]');
    if (cursorDot && cursorOutline && window.matchMedia('(pointer:fine)').matches) {
        window.addEventListener('mousemove', function (e) {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top  = e.clientY + 'px';
            cursorOutline.animate(
                { left: e.clientX + 'px', top: e.clientY + 'px' },
                { duration: 500, fill: 'forwards' }
            );
        });
    }

    // ── 5. THEME TOGGLE ────────────────────────────────────────
    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        var icon = themeToggle.querySelector('i');
        if (localStorage.getItem('luxe-theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
        }
        themeToggle.addEventListener('click', function () {
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('luxe-theme', 'light');
                if (icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('luxe-theme', 'dark');
                if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
            }
        });
    }

    // ── 6. SIDEBAR NAVIGATION ──────────────────────────────────
    var sidebar         = document.getElementById('sidebar');
    var openSidebarBtn  = document.getElementById('open-sidebar');
    var closeSidebarBtn = document.getElementById('close-sidebar');
    var sidebarOverlay  = document.getElementById('sidebar-overlay');
    var navItems        = document.querySelectorAll('.nav-item[data-target]');
    var sections        = document.querySelectorAll('.admin-section');
    var pageTitle       = document.getElementById('page-title');

    function openSidebar() {
        if (sidebar) sidebar.classList.add('open');
        if (sidebarOverlay) sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (openSidebarBtn)  openSidebarBtn.addEventListener('click', openSidebar);
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebar);
    if (sidebarOverlay)  sidebarOverlay.addEventListener('click', closeSidebar);

    navItems.forEach(function (item) {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = item.getAttribute('data-target');
            navItems.forEach(function (n) { n.classList.remove('active'); });
            item.classList.add('active');
            sections.forEach(function (s) { s.classList.remove('active'); });
            var target = document.getElementById(targetId);
            if (target) target.classList.add('active');
            if (pageTitle) pageTitle.textContent = item.querySelector('span').textContent;
            if (window.innerWidth < 992) closeSidebar();
        });
    });

    // ── 7. DATA HELPERS ────────────────────────────────────────
    var DEFAULT_INVENTORY = {
        single: { id: 'single', name: 'Single Room',  capacity: 20, price: 120 },
        double: { id: 'double', name: 'Double Room',  capacity: 15, price: 200 },
        deluxe: { id: 'deluxe', name: 'Deluxe Room',  capacity: 10, price: 350 },
        suite:  { id: 'suite',  name: 'Suite Room',   capacity: 5,  price: 600 }
    };

    function getInventory() {
        var stored = localStorage.getItem('luxe_inventory');
        if (!stored) {
            localStorage.setItem('luxe_inventory', JSON.stringify(DEFAULT_INVENTORY));
            return DEFAULT_INVENTORY;
        }
        return JSON.parse(stored);
    }

    function saveInventory(inv) {
        localStorage.setItem('luxe_inventory', JSON.stringify(inv));
    }

    function getBookings() {
        return JSON.parse(localStorage.getItem('luxe_bookings') || '[]');
    }

    function getFoodOrders() {
        return JSON.parse(localStorage.getItem('luxe_food_orders') || '[]');
    }

    function saveFoodOrders(orders) {
        localStorage.setItem('luxe_food_orders', JSON.stringify(orders));
    }

    function getFoodMenu() {
        return JSON.parse(localStorage.getItem('luxe_food_menu') || '[]');
    }

    function saveFoodMenu(menu) {
        localStorage.setItem('luxe_food_menu', JSON.stringify(menu));
    }

    function escHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function setText(id, val) {
        var el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    function emptyRow(cols, msg) {
        return '<tr><td colspan="' + cols + '" class="text-muted" style="text-align:center;padding:2rem;">' + msg + '</td></tr>';
    }

    // ── 8. RENDER DASHBOARD ────────────────────────────────────
    function renderDashboard() {
        var bookings   = getBookings();
        var inventory  = getInventory();
        var foodOrders = getFoodOrders();
        var foodMenu   = getFoodMenu();

        var today = new Date().toISOString().split('T')[0];

        // ── Stats ──────────────────────────────────────────────
        var totalBookings  = bookings.length;
        var roomRevenue    = bookings.reduce(function (s, b) { return s + (Number(b.total) || 0); }, 0);
        var foodRevenue    = foodOrders.reduce(function (s, o) { return s + (Number(o.total) || 0); }, 0);
        var totalRevenue   = roomRevenue + foodRevenue;

        var activeBookings = bookings.filter(function (b) { return b.checkout >= today; });
        var bookedCounts   = {};
        Object.keys(inventory).forEach(function (k) { bookedCounts[k] = 0; });
        activeBookings.forEach(function (b) {
            if (bookedCounts[b.room] !== undefined) bookedCounts[b.room]++;
        });

        var totalCapacity = 0;
        var totalBooked   = 0;
        Object.keys(inventory).forEach(function (k) {
            totalCapacity += parseInt(inventory[k].capacity);
            totalBooked   += bookedCounts[k];
        });

        var availableRooms = totalCapacity - totalBooked;
        var uniqueEmails   = {};
        bookings.forEach(function (b) { if (b.email) uniqueEmails[b.email] = 1; });
        var totalCustomers = Object.keys(uniqueEmails).length;
        var todayBookings  = bookings.filter(function (b) { return b.date === today; }).length
                           + foodOrders.filter(function (o) { return o.date === today; }).length;

        setText('stat-total-bookings',  totalBookings);
        setText('stat-total-revenue',   '$' + totalRevenue.toLocaleString());
        setText('stat-available-rooms', availableRooms);
        setText('stat-total-customers', totalCustomers);
        setText('notif-badge',          todayBookings);

        // ── Room Availability Bars ─────────────────────────────
        var barsEl = document.getElementById('availability-bars');
        if (barsEl) {
            barsEl.innerHTML = '';
            Object.keys(inventory).forEach(function (key) {
                var room      = inventory[key];
                var booked    = bookedCounts[key] || 0;
                var cap       = parseInt(room.capacity);
                var remaining = cap - booked;
                var pct       = cap > 0 ? Math.round((booked / cap) * 100) : 0;
                var cls       = pct > 80 ? 'bg-danger' : (pct > 50 ? 'bg-warning' : 'bg-success');
                barsEl.innerHTML +=
                    '<div class="availability-item">' +
                        '<div class="d-flex justify-between mb-1">' +
                            '<span><strong>' + escHtml(room.name) + '</strong></span>' +
                            '<span class="text-muted">' + booked + ' Booked | <strong>' + remaining + ' Remaining</strong> / ' + cap + ' Total</span>' +
                        '</div>' +
                        '<div class="progress-bar"><div class="progress-fill ' + cls + '" style="width:' + pct + '%"></div></div>' +
                        '<div class="d-flex justify-between" style="margin-top:4px;">' +
                            '<small class="text-muted">' + pct + '% occupied</small>' +
                            '<small class="text-muted">$' + room.price + '/night</small>' +
                        '</div>' +
                    '</div>';
            });
        }

        // ── Recent Activity ────────────────────────────────────
        var actEl = document.getElementById('activity-list');
        if (actEl) {
            actEl.innerHTML = '';
            var recentBookings = bookings.slice().reverse().slice(0, 3);
            var recentFood     = foodOrders.slice().reverse().slice(0, 3);
            var combined = recentBookings.map(function (b) {
                return { type: 'booking', name: b.name, detail: b.roomLabel || 'Room', date: b.date || '', id: b.id };
            }).concat(recentFood.map(function (o) {
                return { type: 'food', name: o.customer, detail: o.item, date: o.date || '', id: o.id };
            }));
            combined.sort(function (a, b) { return b.date.localeCompare(a.date); });
            combined = combined.slice(0, 6);

            if (combined.length === 0) {
                actEl.innerHTML = '<li class="text-muted" style="padding:1rem 0;font-size:0.9rem;">No recent activity.</li>';
            } else {
                combined.forEach(function (item) {
                    var icon  = item.type === 'food' ? 'fa-utensils' : 'fa-bookmark';
                    var color = item.type === 'food' ? 'bg-warning-light text-warning' : 'bg-primary-light text-primary';
                    actEl.innerHTML +=
                        '<li>' +
                            '<div class="activity-icon ' + color + '"><i class="fa-solid ' + icon + '"></i></div>' +
                            '<div class="activity-text">' +
                                '<strong>' + escHtml(item.name) + '</strong> — ' + escHtml(item.detail) +
                                '<div class="activity-time">' + (item.date || 'Recently') + ' &bull; ' + escHtml(item.id) + '</div>' +
                            '</div>' +
                        '</li>';
                });
            }
        }

        // ── Bookings Table ─────────────────────────────────────
        var bookTbody = document.getElementById('bookings-table-body');
        if (bookTbody) {
            if (bookings.length === 0) {
                bookTbody.innerHTML = emptyRow(7, 'No bookings found.');
            } else {
                bookTbody.innerHTML = '';
                bookings.slice().reverse().forEach(function (b, i) {
                    var realIdx    = bookings.length - 1 - i;
                    var statusCls  = b.status === 'Confirmed' ? 'badge-success' : 'badge-warning';
                    var activeBadge = (b.checkout >= today) ? '<span class="badge badge-info" style="margin-left:4px;">Active</span>' : '';
                    bookTbody.innerHTML +=
                        '<tr>' +
                            '<td><strong>' + escHtml(b.id) + '</strong></td>' +
                            '<td>' + escHtml(b.name) + '<small>' + escHtml(b.email || '') + '</small></td>' +
                            '<td>' + escHtml(b.roomLabel || '') + '</td>' +
                            '<td>' + (b.checkin || '') + '</td>' +
                            '<td>' + (b.checkout || '') + '</td>' +
                            '<td><span class="badge ' + statusCls + '">' + escHtml(b.status) + '</span>' + activeBadge + '</td>' +
                            '<td><button class="btn-icon danger" onclick="deleteBooking(' + realIdx + ')" title="Delete"><i class="fa-solid fa-trash"></i></button></td>' +
                        '</tr>';
                });
            }
        }

        // ── Rooms Table ────────────────────────────────────────
        var roomsTbody = document.getElementById('rooms-table-body');
        if (roomsTbody) {
            roomsTbody.innerHTML = '';
            Object.keys(inventory).forEach(function (key) {
                var room      = inventory[key];
                var booked    = bookedCounts[key] || 0;
                var remaining = parseInt(room.capacity) - booked;
                var pct       = room.capacity > 0 ? Math.round((booked / room.capacity) * 100) : 0;
                var statusBadge = pct >= 100
                    ? '<span class="badge badge-danger">Full</span>'
                    : (pct >= 70 ? '<span class="badge badge-warning">Limited</span>' : '<span class="badge badge-success">Available</span>');
                roomsTbody.innerHTML +=
                    '<tr>' +
                        '<td><strong>' + escHtml(room.name) + '</strong><small>' + key + '</small></td>' +
                        '<td>' + room.capacity + '</td>' +
                        '<td>' + booked + '</td>' +
                        '<td><strong>' + remaining + '</strong></td>' +
                        '<td>$' + room.price + '</td>' +
                        '<td>' + statusBadge + '</td>' +
                        '<td>' +
                            '<button class="btn-icon" onclick="editRoom(\'' + key + '\')" title="Edit"><i class="fa-solid fa-pen"></i></button>' +
                            '<button class="btn-icon danger" onclick="deleteRoom(\'' + key + '\')" title="Delete"><i class="fa-solid fa-trash"></i></button>' +
                        '</td>' +
                    '</tr>';
            });
        }

        // ── Customers Table ────────────────────────────────────
        var custTbody = document.getElementById('customers-table-body');
        if (custTbody) {
            var custMap = {};
            bookings.forEach(function (b) {
                var key = b.email || b.name;
                if (!custMap[key]) custMap[key] = { name: b.name, email: b.email || 'N/A', phone: b.phone || 'N/A', bookings: 0, spent: 0 };
                custMap[key].bookings++;
                custMap[key].spent += Number(b.total) || 0;
            });
            var custs = Object.values(custMap);
            if (custs.length === 0) {
                custTbody.innerHTML = emptyRow(5, 'No customers yet.');
            } else {
                custTbody.innerHTML = '';
                custs.forEach(function (c) {
                    custTbody.innerHTML +=
                        '<tr>' +
                            '<td><strong>' + escHtml(c.name) + '</strong></td>' +
                            '<td>' + escHtml(c.email) + '</td>' +
                            '<td>' + escHtml(c.phone) + '</td>' +
                            '<td>' + c.bookings + '</td>' +
                            '<td><strong>$' + c.spent.toLocaleString() + '</strong></td>' +
                        '</tr>';
                });
            }
        }

        // ── Food Orders Table ──────────────────────────────────
        var foodOrdersTbody = document.getElementById('food-orders-table-body');
        if (foodOrdersTbody) {
            if (foodOrders.length === 0) {
                foodOrdersTbody.innerHTML = emptyRow(8, 'No food orders yet. Orders placed on the Food page will appear here.');
            } else {
                foodOrdersTbody.innerHTML = '';
                foodOrders.slice().reverse().forEach(function (o, i) {
                    var realIdx = foodOrders.length - 1 - i;
                    var statusCls = o.status === 'Completed' ? 'badge-success'
                        : (o.status === 'Cancelled' ? 'badge-danger' : 'badge-warning');
                    foodOrdersTbody.innerHTML +=
                        '<tr>' +
                            '<td><strong>' + escHtml(o.id) + '</strong></td>' +
                            '<td>' + escHtml(o.customer) + '<small>' + escHtml(o.email || '') + '</small></td>' +
                            '<td>' + escHtml(o.room || '') + '</td>' +
                            '<td>' + escHtml(o.item) + '</td>' +
                            '<td>' + (o.quantity || 1) + '</td>' +
                            '<td><strong>$' + (o.total || 0) + '</strong></td>' +
                            '<td><span class="badge ' + statusCls + '">' + escHtml(o.status || 'Pending') + '</span></td>' +
                            '<td class="order-actions">' +
                                '<button class="btn-icon" onclick="completeFoodOrder(' + realIdx + ')" title="Mark Complete"><i class="fa-solid fa-check"></i></button>' +
                                '<button class="btn-icon danger" onclick="deleteFoodOrder(' + realIdx + ')" title="Delete"><i class="fa-solid fa-trash"></i></button>' +
                            '</td>' +
                        '</tr>';
                });
            }
        }

        // ── Food Menu Table ────────────────────────────────────
        var foodMenuTbody = document.getElementById('food-menu-table-body');
        if (foodMenuTbody) {
            if (foodMenu.length === 0) {
                foodMenuTbody.innerHTML = emptyRow(5, 'No menu items. Add dishes from the Food page or click "Add Dish".');
            } else {
                foodMenuTbody.innerHTML = '';
                foodMenu.forEach(function (item, idx) {
                    foodMenuTbody.innerHTML +=
                        '<tr>' +
                            '<td><img src="' + escHtml(item.img || '') + '" alt="' + escHtml(item.name) + '" class="menu-thumb" onerror="this.style.display=\'none\'"></td>' +
                            '<td><strong>' + escHtml(item.name) + '</strong></td>' +
                            '<td><span class="badge badge-primary">' + escHtml(item.cat || item.category || '') + '</span></td>' +
                            '<td>$' + (item.price || 0) + '</td>' +
                            '<td>' +
                                '<button class="btn-icon danger" onclick="deleteFoodItem(' + idx + ')" title="Delete"><i class="fa-solid fa-trash"></i></button>' +
                            '</td>' +
                        '</tr>';
                });
            }
        }

        // ── Payments Table ─────────────────────────────────────
        var payTbody = document.getElementById('payments-table-body');
        if (payTbody) {
            var allPayments = [];
            bookings.forEach(function (b) {
                allPayments.push({ txnId: b.txnId || '#TXN-N/A', refId: b.id, customer: b.name, date: b.date || '', amount: b.total || 0, method: b.payment || 'N/A', type: 'Room Booking' });
            });
            foodOrders.forEach(function (o) {
                allPayments.push({ txnId: o.id, refId: o.id, customer: o.customer, date: o.date || '', amount: o.total || 0, method: o.payment || 'N/A', type: 'Food Order' });
            });
            allPayments.sort(function (a, b) { return b.date.localeCompare(a.date); });

            if (allPayments.length === 0) {
                payTbody.innerHTML = emptyRow(7, 'No payment records yet.');
            } else {
                payTbody.innerHTML = '';
                allPayments.forEach(function (p) {
                    payTbody.innerHTML +=
                        '<tr>' +
                            '<td><strong>' + escHtml(p.txnId) + '</strong></td>' +
                            '<td>' + escHtml(p.refId) + '</td>' +
                            '<td>' + escHtml(p.customer) + '</td>' +
                            '<td>' + (p.date || 'N/A') + '</td>' +
                            '<td><strong>$' + Number(p.amount).toLocaleString() + '</strong></td>' +
                            '<td>' + escHtml(p.method) + '</td>' +
                            '<td><span class="badge badge-success">Completed</span></td>' +
                        '</tr>';
                });
            }
        }
    }

    renderDashboard();

    // Auto-refresh when another tab places an order or booking
    window.addEventListener('storage', function (e) {
        if (['luxe_bookings','luxe_inventory','luxe_food_orders','luxe_food_menu'].indexOf(e.key) !== -1) {
            renderDashboard();
        }
    });

    // ── 9. ROOM MODAL ──────────────────────────────────────────
    var roomModal      = document.getElementById('room-modal');
    var closeRoomModal = document.getElementById('close-room-modal');
    var roomForm       = document.getElementById('room-form');
    var addRoomBtn     = document.getElementById('btn-add-room');

    if (addRoomBtn) {
        addRoomBtn.addEventListener('click', function () {
            if (roomForm) roomForm.reset();
            var typeIdField = document.getElementById('room-type-id');
            if (typeIdField) typeIdField.readOnly = false;
            if (roomModal) roomModal.classList.add('active');
        });
    }

    if (closeRoomModal) {
        closeRoomModal.addEventListener('click', function () {
            if (roomModal) roomModal.classList.remove('active');
        });
    }

    if (roomModal) {
        roomModal.addEventListener('click', function (e) {
            if (e.target === roomModal) roomModal.classList.remove('active');
        });
    }

    if (roomForm) {
        roomForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var id       = document.getElementById('room-type-id').value.trim().toLowerCase().replace(/\s+/g, '-');
            var name     = document.getElementById('room-display-name').value.trim();
            var capacity = parseInt(document.getElementById('room-capacity').value);
            var price    = parseInt(document.getElementById('room-price').value);
            if (!id || !name || !capacity || !price) return;
            var inv = getInventory();
            inv[id] = { id: id, name: name, capacity: capacity, price: price };
            saveInventory(inv);
            if (roomModal) roomModal.classList.remove('active');
            renderDashboard();
        });
    }

    window.editRoom = function (id) {
        var inv  = getInventory();
        var room = inv[id];
        if (!room) return;
        document.getElementById('room-type-id').value      = room.id;
        document.getElementById('room-type-id').readOnly   = true;
        document.getElementById('room-display-name').value = room.name;
        document.getElementById('room-capacity').value     = room.capacity;
        document.getElementById('room-price').value        = room.price;
        if (roomModal) roomModal.classList.add('active');
    };

    window.deleteRoom = function (id) {
        if (!confirm('Delete room category "' + id + '"? This cannot be undone.')) return;
        var inv = getInventory();
        delete inv[id];
        saveInventory(inv);
        renderDashboard();
    };

    window.deleteBooking = function (index) {
        if (!confirm('Delete this booking? This cannot be undone.')) return;
        var bookings = getBookings();
        bookings.splice(index, 1);
        localStorage.setItem('luxe_bookings', JSON.stringify(bookings));
        renderDashboard();
    };

    // ── 10. FOOD ORDER ACTIONS ─────────────────────────────────
    window.completeFoodOrder = function (index) {
        var orders = getFoodOrders();
        if (!orders[index]) return;
        orders[index].status = 'Completed';
        saveFoodOrders(orders);
        renderDashboard();
    };

    window.deleteFoodOrder = function (index) {
        if (!confirm('Delete this food order? This cannot be undone.')) return;
        var orders = getFoodOrders();
        orders.splice(index, 1);
        saveFoodOrders(orders);
        renderDashboard();
    };

    window.deleteFoodItem = function (index) {
        if (!confirm('Remove this dish from the menu?')) return;
        var menu = getFoodMenu();
        menu.splice(index, 1);
        saveFoodMenu(menu);
        renderDashboard();
    };

    // ── 11. ADD FOOD ITEM (basic modal) ────────────────────────
    var addFoodBtn = document.getElementById('btn-add-food');
    if (addFoodBtn) {
        addFoodBtn.addEventListener('click', function () {
            var name  = prompt('Dish name:');
            if (!name) return;
            var cat   = prompt('Category (Breakfast/Lunch/Dinner/Desserts/Drinks/Special):') || 'Special';
            var price = parseFloat(prompt('Price ($):') || '0');
            var img   = prompt('Image URL (Unsplash link):') || '';
            var menu  = getFoodMenu();
            menu.push({ id: 'custom-' + Date.now(), name: name, cat: cat, category: cat, price: price, img: img, desc: '', rating: 4.5, reviews: 0, badge: '' });
            saveFoodMenu(menu);
            renderDashboard();
        });
    }

    // ── 12. SEARCH FILTERS ─────────────────────────────────────
    function bindSearch(inputId, tbodyId) {
        var input = document.getElementById(inputId);
        if (!input) return;
        input.addEventListener('input', function () {
            var term = this.value.toLowerCase();
            var rows = document.querySelectorAll('#' + tbodyId + ' tr');
            rows.forEach(function (row) {
                row.style.display = row.textContent.toLowerCase().indexOf(term) !== -1 ? '' : 'none';
            });
        });
    }

    bindSearch('search-bookings',    'bookings-table-body');
    bindSearch('search-customers',   'customers-table-body');
    bindSearch('search-food-orders', 'food-orders-table-body');

}); // end DOMContentLoaded
