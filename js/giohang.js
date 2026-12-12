// JAVASCRIPT XỬ LÝ GIỎ HÀNG RIÊNG BIỆT CHO TỪNG TÀI KHOẢN, TỒN KHO, MÃ GIẢM GIÁ & LIÊN KẾT SẢN PHẨM (UC-05)

// Danh sách sản phẩm có trang chi tiết riêng (chitietsp.html?id=...)
const DETAIL_PRODUCT_IDS = new Set(['vinf01', 'yam01', 'honda01', 'mt02', '50cc01', 'nk01']);

// Tồn kho mặc định cho sản phẩm (UC-05 & UC-06)
const DEFAULT_PRODUCT_STOCK = {
    vinf01: 8, vinf02: 10, vinf03: 7, vinf04: 6, vinf05: 5, vinf06: 9, vinf07: 4, vinf08: 6, vinf09: 12, vinf10: 5,
    honda01: 10, honda02: 4, honda03: 9, honda04: 15, honda05: 8, honda06: 14, honda07: 7, honda08: 5, honda09: 11, honda10: 6,
    yam01: 9, yam02: 11, yam03: 7, yam04: 8, yam05: 6, yam06: 12, yam07: 5, yam08: 10, yam09: 4, yam10: 7,
    mt01: 5, mt02: 4, mt03: 2, mt04: 3, mt05: 3, mt06: 4, mt07: 6, mt08: 5, mt09: 8, mt10: 3, mt11: 2, mt12: 5,
    '50cc01': 12, '50cc02': 10, '50cc03': 8, '50cc04': 9, '50cc05': 7, '50cc06': 11, '50cc07': 6, '50cc08': 8, '50cc09': 10, '50cc10': 5,
    nk01: 4, nk02: 5, nk03: 4, nk04: 3, nk05: 4, nk06: 6, nk07: 2, nk08: 2, nk09: 7, nk10: 5, nk11: 2, nk12: 3, nk13: 4
};

// Danh sách mã giảm giá hợp lệ của cửa hàng
const STORE_COUPONS = {
    HQMOTOR10: {
        code: 'HQMOTOR10',
        type: 'percent',
        value: 10,
        maxDiscount: 5000000,
        minOrder: 0,
        description: 'Giảm 10% (tối đa 5.000.000₫)'
    },
    VINFAST500: {
        code: 'VINFAST500',
        type: 'fixed',
        value: 500000,
        maxDiscount: 500000,
        minOrder: 15000000,
        description: 'Giảm 500.000₫ cho đơn từ 15.000.000₫'
    },
    TRAGOP0: {
        code: 'TRAGOP0',
        type: 'fixed',
        value: 1000000,
        maxDiscount: 1000000,
        minOrder: 30000000,
        description: 'Giảm 1.000.000₫ cho đơn từ 30.000.000₫'
    },
    FREESHIP: {
        code: 'FREESHIP',
        type: 'fixed',
        value: 300000,
        maxDiscount: 300000,
        minOrder: 10000000,
        description: 'Hỗ trợ 300.000₫ phí giao xe cho đơn từ 10.000.000₫'
    },
    SV2026: {
        code: 'SV2026',
        type: 'percent',
        value: 5,
        maxDiscount: 3000000,
        minOrder: 0,
        description: 'Ưu đãi sinh viên giảm 5% (tối đa 3.000.000₫)'
    }
};

// Lấy thông tin tài khoản đang đăng nhập
function getCartUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('user'));
}

// Lấy định danh chuẩn hóa của người dùng
function getUserStorageSuffix() {
    const user = getCartUser();
    if (user && (user.username || user.email || user.tailkhoan)) {
        return (user.username || user.email || user.tailkhoan).toLowerCase().replace(/[^a-z0-9]/g, '_');
    }
    return 'guest';
}

// Lấy khóa lưu trữ giỏ hàng riêng cho tài khoản đang đăng nhập
function getCartStorageKey() {
    return `cart_${getUserStorageSuffix()}`;
}

function getCouponStorageKey() {
    return `coupon_${getUserStorageSuffix()}`;
}

// Lấy số lượng tồn kho của sản phẩm
function getProductStock(productId) {
    const customStock = JSON.parse(localStorage.getItem('productStock')) || {};
    if (customStock[productId] !== undefined) {
        return parseInt(customStock[productId], 10);
    }
    if (DEFAULT_PRODUCT_STOCK[productId] !== undefined) {
        return DEFAULT_PRODUCT_STOCK[productId];
    }
    return 10;
}

// Lấy đường dẫn trang sản phẩm / chi tiết sản phẩm tương ứng
function getProductUrl(product) {
    if (!product) return '../html/Home.html';
    if (product.url) return product.url;
    const id = String(product.id || '').toLowerCase();
    if (DETAIL_PRODUCT_IDS.has(id)) {
        return `../html/chitietsp.html?id=${id}`;
    }
    if (id.startsWith('vinf')) return '../html/sanphamvinf.html';
    if (id.startsWith('honda')) return '../html/sanphamhonda.html';
    if (id.startsWith('yam')) return '../html/sanphamyamaha.html';
    if (id.startsWith('mt')) return '../html/xemotor.html';
    if (id.startsWith('50cc')) return '../html/xe50cc.html';
    if (id.startsWith('nk')) return '../html/xenhapkhau.html';
    return '../html/Home.html';
}

// Lấy danh sách sản phẩm trong giỏ hàng
function getCart() {
    const key = getCartStorageKey();
    let cart = JSON.parse(localStorage.getItem(key));
    if (!cart || !Array.isArray(cart)) {
        cart = [];
    }
    return cart;
}

// Lưu giỏ hàng
function saveCart(cart) {
    const key = getCartStorageKey();
    localStorage.setItem(key, JSON.stringify(cart));
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Chuẩn hóa đường dẫn ảnh để hoạt động đúng khi file HTML nằm trong thư mục html/
function normalizeImgPath(path) {
    if (!path) return '../img/motorcycle.png';
    if (path.startsWith('img/')) return '../' + path;
    return path;
}

// Thêm sản phẩm vào giỏ hàng (Tuân thủ UC-03 & UC-05: Bắt buộc đăng nhập & kiểm tra tồn kho)
function addToCart(product) {
    const user = getCartUser();
    if (!user) {
        alert('Vui lòng đăng nhập tài khoản để thêm sản phẩm vào giỏ hàng!');
        window.location.href = '../html/dangnhap.html';
        return false;
    }

    const stock = getProductStock(product.id);
    if (stock <= 0) {
        alert(`Sản phẩm "${product.name}" hiện đã hết hàng!`);
        return false;
    }

    let cart = getCart();
    let found = cart.find(item => item.id === product.id);
    const currentQty = found ? (parseInt(found.quantity, 10) || 0) : 0;

    if (currentQty + 1 > stock) {
        alert(`Vượt quá số lượng tồn kho! Sản phẩm "${product.name}" chỉ còn ${stock} chiếc trong kho.`);
        return false;
    }

    const normalizedProduct = {
        ...product,
        quantity: 1,
        image: normalizeImgPath(product.image),
        url: getProductUrl(product)
    };

    if (found) {
        found.quantity = currentQty + 1;
        found.url = normalizedProduct.url;
    } else {
        cart.push(normalizedProduct);
    }

    saveCart(cart);
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
    return true;
}

// Định dạng tiền tệ VND
function formatCurrency(amount) {
    if (typeof amount === 'string') {
        amount = parseFloat(amount.replace(/[^0-9,-]/g, '').replace(',', '.')) || 0;
    }
    return Math.round(amount).toLocaleString('vi-VN') + '₫';
}

// Tính giảm giá theo mã
function calculateCouponDiscount(subtotal, couponCode) {
    if (!couponCode) return { valid: false, discount: 0, coupon: null, reason: '' };
    const code = couponCode.trim().toUpperCase();
    const coupon = STORE_COUPONS[code];
    if (!coupon) {
        return { valid: false, discount: 0, coupon: null, reason: 'Mã giảm giá không tồn tại hoặc đã hết hạn.' };
    }
    if (subtotal < coupon.minOrder) {
        return {
            valid: false,
            discount: 0,
            coupon,
            reason: `Mã ${code} chỉ áp dụng cho đơn hàng từ ${formatCurrency(coupon.minOrder)}.`
        };
    }
    let discount = 0;
    if (coupon.type === 'percent') {
        discount = Math.round((subtotal * coupon.value) / 100);
        if (coupon.maxDiscount && discount > coupon.maxDiscount) {
            discount = coupon.maxDiscount;
        }
    } else {
        discount = coupon.value;
    }
    discount = Math.min(discount, subtotal);
    return { valid: true, discount, coupon, reason: '' };
}

function showCouponMessage(text, type) {
    const msgEl = document.getElementById('coupon-message');
    if (!msgEl) return;
    msgEl.textContent = text;
    msgEl.className = 'coupon-message' + (type ? ' ' + type : '');
}

function getStoredCouponCode() {
    return localStorage.getItem(getCouponStorageKey()) || localStorage.getItem('appliedCouponCode') || '';
}

function setStoredCouponCode(code) {
    if (code) {
        localStorage.setItem(getCouponStorageKey(), code);
        localStorage.setItem('appliedCouponCode', code);
    } else {
        localStorage.removeItem(getCouponStorageKey());
        localStorage.removeItem('appliedCouponCode');
    }
}

// Áp dụng mã giảm giá từ ô nhập
function applyCoupon() {
    const inputEl = document.getElementById('coupon-input');
    if (!inputEl) return;
    const code = inputEl.value.trim().toUpperCase();
    if (!code) {
        showCouponMessage('Vui lòng nhập mã giảm giá.', 'error');
        return;
    }
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price) || 0) * (parseInt(item.quantity, 10) || 1), 0);
    const result = calculateCouponDiscount(subtotal, code);
    if (!result.valid) {
        showCouponMessage(result.reason, 'error');
        return;
    }
    setStoredCouponCode(code);
    showCouponMessage(`Đã áp dụng mã ${code}: ${result.coupon.description}`, 'success');
    renderCart();
}

// Chọn nhanh mã từ danh sách gợi ý
function selectAndApplyCoupon(code) {
    const inputEl = document.getElementById('coupon-input');
    if (inputEl) {
        inputEl.value = code;
    }
    applyCoupon();
}

// Hủy mã giảm giá
function removeCoupon() {
    setStoredCouponCode('');
    const inputEl = document.getElementById('coupon-input');
    if (inputEl) inputEl.value = '';
    showCouponMessage('Đã hủy mã giảm giá.', '');
    renderCart();
}

// Hiển thị giỏ hàng trên trang giohang.html
function renderCart() {
    const itemsContainer = document.getElementById('cart-items');
    if (!itemsContainer) return; // Nếu không phải trang giohang.html thì không chạy

    const mainWrapper = document.getElementById('cart-main-wrapper');
    const summary = document.querySelector('.cart-summary');
    const empty = document.getElementById('cart-empty-state') || document.querySelector('.cart-empty');
    const loginRequired = document.getElementById('cart-login-required');
    const cartTable = document.getElementById('cart-table');
    const goHomeUpdate = document.querySelector('.gohome-update');

    // Ngoại lệ 1.0A (UC-05): Khách hàng chưa đăng nhập -> yêu cầu đăng nhập
    const user = getCartUser();
    if (!user) {
        if (mainWrapper) mainWrapper.style.display = 'none';
        if (empty) empty.style.display = 'none';
        if (loginRequired) loginRequired.style.display = 'block';
        return;
    }

    if (loginRequired) loginRequired.style.display = 'none';
    if (mainWrapper) mainWrapper.style.display = 'flex';

    const cart = getCart();

    if (cart.length === 0) {
        itemsContainer.innerHTML = '';
        if (summary) summary.style.display = "none";
        if (empty) empty.style.display = "block";
        if (cartTable) cartTable.style.display = "none";
        if (goHomeUpdate) goHomeUpdate.style.display = "none";
        localStorage.removeItem('cartTotal');
        localStorage.removeItem('cartSubtotal');
        localStorage.removeItem('cartDiscount');
        localStorage.removeItem('cartTotalNumber');
        return;
    }

    if (cartTable) cartTable.style.display = "block";
    if (summary) summary.style.display = "block";
    if (empty) empty.style.display = "none";
    if (goHomeUpdate) goHomeUpdate.style.display = "flex";

    itemsContainer.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemPrice = parseFloat(item.price) || 0;
        const itemQuantity = parseInt(item.quantity, 10) || 1;
        const itemTotal = itemPrice * itemQuantity;
        const stock = getProductStock(item.id);
        const productUrl = getProductUrl(item);
        subtotal += itemTotal;

        itemsContainer.innerHTML += `
            <div class="cart-part">
                <div class="cart-img">
                    <a href="${productUrl}" class="cart-product-link" title="Xem chi tiết ${item.name}">
                        <img src="${normalizeImgPath(item.image)}" alt="${item.name}" onerror="this.src='../img/motorcycle.png'">
                    </a>
                </div>
                <div class="cart-desc">
                    <a href="${productUrl}" class="cart-product-link" title="Xem chi tiết ${item.name}">
                        <h3>${item.name}</h3>
                    </a>
                    <span class="cart-stock-note">Tồn kho: ${stock} sản phẩm</span>
                </div>
                <div class="cart-quantity">
                    <input type="number" value="${itemQuantity}" min="0" max="${stock}" onchange="updateQuantity('${item.id}', this.value)">
                </div>
                <div class="cart-price"><h4>${formatCurrency(itemPrice)}</h4></div>
                <div class="cart-total"><h4>${formatCurrency(itemTotal)}</h4></div>
                <div class="cart-remove"><button onclick="removeItem('${item.id}')">Xóa</button></div>
            </div>`;
    });

    // Xử lý mã giảm giá
    const savedCode = getStoredCouponCode();
    let discount = 0;
    const discountRow = document.getElementById('discount-row');
    const discountAmountEl = document.getElementById('discount-amount');
    const couponBadgeEl = document.getElementById('applied-coupon-badge');
    const removeCouponBtn = document.getElementById('remove-coupon-btn');
    const couponInput = document.getElementById('coupon-input');

    if (savedCode) {
        const couponCheck = calculateCouponDiscount(subtotal, savedCode);
        if (couponCheck.valid) {
            discount = couponCheck.discount;
            if (discountRow) discountRow.style.display = 'flex';
            if (discountAmountEl) discountAmountEl.textContent = '-' + formatCurrency(discount);
            if (couponBadgeEl) couponBadgeEl.textContent = savedCode;
            if (removeCouponBtn) removeCouponBtn.style.display = 'block';
            if (couponInput && !couponInput.value) couponInput.value = savedCode;
            showCouponMessage(`Đang áp dụng mã ${savedCode}: ${couponCheck.coupon.description}`, 'success');
        } else {
            setStoredCouponCode('');
            if (discountRow) discountRow.style.display = 'none';
            if (removeCouponBtn) removeCouponBtn.style.display = 'none';
            showCouponMessage(couponCheck.reason, 'error');
        }
    } else {
        if (discountRow) discountRow.style.display = 'none';
        if (removeCouponBtn) removeCouponBtn.style.display = 'none';
    }

    const total = Math.max(0, subtotal - discount);

    const subtotalEl = document.getElementById("subtotal");
    const totalEl = document.getElementById("total");
    if (subtotalEl) subtotalEl.innerText = formatCurrency(subtotal);
    if (totalEl) totalEl.innerText = formatCurrency(total);

    localStorage.setItem('cartSubtotal', formatCurrency(subtotal));
    localStorage.setItem('cartDiscount', formatCurrency(discount));
    localStorage.setItem('cartTotal', formatCurrency(total));
    localStorage.setItem('cartTotalNumber', String(total));
}

// Cập nhật số lượng sản phẩm (UC-05: kiểm tra tồn kho & hỏi xóa khi <= 0)
function updateQuantity(id, value) {
    let cart = getCart();
    const item = cart.find(p => p.id === id);
    if (!item) return;

    const parsed = parseInt(value, 10);
    if (isNaN(parsed) || parsed <= 0) {
        if (confirm(`Bạn nhập số lượng không hợp lệ (${value}). Bạn có muốn xóa "${item.name}" khỏi giỏ hàng không?`)) {
            removeItem(id);
        } else {
            renderCart();
        }
        return;
    }

    const stock = getProductStock(id);
    if (parsed > stock) {
        alert(`Vượt quá số lượng tồn kho! "${item.name}" chỉ còn ${stock} sản phẩm.`);
        item.quantity = stock;
    } else {
        item.quantity = parsed;
    }

    saveCart(cart);
    renderCart();
}

// Xóa 1 sản phẩm khỏi giỏ hàng
function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(p => p.id !== id);
    saveCart(cart);
    renderCart();
}

// Khởi tạo các sự kiện khi trang đã tải xong
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cart-items')) {
        renderCart();

        const removeAllBtn = document.querySelector('.RemoveAll');
        if (removeAllBtn) {
            removeAllBtn.addEventListener('click', () => {
                if (confirm('Bạn có chắc chắn muốn xóa tất cả sản phẩm khỏi giỏ hàng?')) {
                    saveCart([]);
                    setStoredCouponCode('');
                    renderCart();
                }
            });
        }

        const couponInput = document.getElementById('coupon-input');
        if (couponInput) {
            couponInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    applyCoupon();
                }
            });
        }

        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', (e) => {
                if (!getCartUser()) {
                    e.preventDefault();
                    alert('Vui lòng đăng nhập để tiến hành đặt hàng!');
                    window.location.href = '../html/dangnhap.html';
                    return;
                }
                if (getCart().length === 0) {
                    e.preventDefault();
                    alert('Giỏ hàng của bạn đang trống!');
                }
            });
        }
    }
});
