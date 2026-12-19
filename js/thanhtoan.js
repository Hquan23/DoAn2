// JAVASCRIPT XỬ LÝ ĐẶT HÀNG & THANH TOÁN (UC-06)

function getSavedAddressesForUser(user) {
    if (!user) return [];
    const suffix = (user.username || user.email || user.tailkhoan || 'guest').toLowerCase().replace(/[^a-z0-9]/g, '_');
    const storageKey = `userAddresses_${suffix}`;
    let addresses = JSON.parse(localStorage.getItem(storageKey));
    if (!Array.isArray(addresses) || addresses.length === 0) {
        const defaultName = user.fullname || user.username || '';
        const defaultPhone = user.phone || '';
        const defaultDetail = user.address || '';
        if (defaultName || defaultPhone || defaultDetail) {
            addresses = [{
                id: 'addr_default',
                name: defaultName,
                phone: defaultPhone,
                detail: defaultDetail,
                isDefault: true
            }];
            localStorage.setItem(storageKey, JSON.stringify(addresses));
        } else {
            addresses = [];
        }
    }
    return addresses;
}

function populateSavedAddresses(user, form) {
    const box = document.getElementById('saved-address-box');
    const select = document.getElementById('saved-address-select');
    if (!box || !select || !form) return;

    const addresses = getSavedAddressesForUser(user);
    if (addresses.length === 0) {
        box.style.display = 'none';
        return;
    }

    box.style.display = 'block';
    select.innerHTML = '<option value="">-- Chọn từ sổ địa chỉ hoặc nhập mới bên dưới --</option>';

    let defaultIdx = -1;
    addresses.forEach((addr, idx) => {
        const option = document.createElement('option');
        option.value = String(idx);
        option.textContent = `${addr.name} - ${addr.phone} | ${addr.detail}${addr.isDefault ? ' (Mặc định)' : ''}`;
        select.appendChild(option);
        if (addr.isDefault && defaultIdx === -1) {
            defaultIdx = idx;
        }
    });

    const applyAddress = (addr) => {
        if (!addr) return;
        if (addr.name && form.elements['name']) form.elements['name'].value = addr.name;
        if (addr.phone && form.elements['phone']) form.elements['phone'].value = addr.phone;
        if (addr.detail && form.elements['address']) form.elements['address'].value = addr.detail;
    };

    if (defaultIdx !== -1) {
        select.value = String(defaultIdx);
        applyAddress(addresses[defaultIdx]);
    }

    select.addEventListener('change', () => {
        if (select.value === '') return;
        const chosen = addresses[parseInt(select.value, 10)];
        applyAddress(chosen);
    });
}

function updatePaymentUI() {
    const selected = document.querySelector('input[name="payment"]:checked');
    const bankBox = document.getElementById('bank-info-box');
    const tragopBox = document.getElementById('tragop-info-box');
    const orderBtn = document.getElementById('btn-place-order');

    if (!selected) return;

    if (bankBox) bankBox.style.display = selected.value === 'bank' ? 'block' : 'none';
    if (tragopBox) tragopBox.style.display = selected.value === 'tragop' ? 'flex' : 'none';

    if (orderBtn) {
        if (selected.value === 'tragop') {
            orderBtn.textContent = 'ĐẶT HÀNG & ĐĂNG KÝ TRẢ GÓP';
            orderBtn.classList.add('btn-tragop');
        } else {
            orderBtn.textContent = 'ĐẶT HÀNG';
            orderBtn.classList.remove('btn-tragop');
        }
    }
}

document.querySelectorAll('input[name="payment"]').forEach(input => {
    input.addEventListener('change', updatePaymentUI);
});

document.addEventListener('DOMContentLoaded', () => {
    const user = getCartUser();
    const container = document.getElementById('checkout-container');
    const guard = document.getElementById('checkout-login-required');

    // Ngoại lệ 1.0A (UC-06): Khách hàng chưa đăng nhập -> yêu cầu đăng nhập
    if (!user) {
        if (container) container.style.display = 'none';
        if (guard) guard.style.display = 'block';
        return;
    }

    if (container) container.style.display = 'flex';
    if (guard) guard.style.display = 'none';

    const form = document.getElementById('checkout-form');
    if (form) {
        if (user.fullname && form.elements['name']) form.elements['name'].value = user.fullname;
        if (user.phone && form.elements['phone']) form.elements['phone'].value = user.phone;
        if (user.email && form.elements['email']) form.elements['email'].value = user.email;
        if (user.address && form.elements['address']) form.elements['address'].value = user.address;
        populateSavedAddresses(user, form);
    }

    const cart = getCart();
    const orderItemsDisplay = document.getElementById('order-items-display');
    const subtotalDisplay = document.getElementById('order-subtotal-display');
    const discountRow = document.getElementById('order-discount-row');
    const discountDisplay = document.getElementById('order-discount-display');
    const couponCodeEl = document.getElementById('order-coupon-code');
    const cartTotalDisplay = document.getElementById('cart-total-display');

    orderItemsDisplay.innerHTML = '';
    let subtotal = 0;

    if (cart.length > 0) {
        cart.forEach(item => {
            const itemPrice = parseFloat(item.price) || 0;
            const itemQty = parseInt(item.quantity, 10) || 1;
            const lineTotal = itemPrice * itemQty;
            subtotal += lineTotal;

            const orderItemDiv = document.createElement('div');
            orderItemDiv.classList.add('order-item');
            const productUrl = getProductUrl(item);
            orderItemDiv.innerHTML = `
                <a href="${productUrl}" class="order-item-link">${item.name} × ${itemQty}</a>
                <span>${formatCurrency(lineTotal)}</span>
            `;
            orderItemsDisplay.appendChild(orderItemDiv);
        });
    } else {
        orderItemsDisplay.innerHTML = '<div class="order-item"><span>Không có sản phẩm trong giỏ hàng.</span></div>';
    }

    const couponCode = getStoredCouponCode();
    const couponInfo = calculateCouponDiscount(subtotal, couponCode);
    const discount = couponInfo.valid ? couponInfo.discount : 0;
    const finalTotal = Math.max(0, subtotal - discount);

    if (subtotalDisplay) subtotalDisplay.textContent = formatCurrency(subtotal);
    if (discount > 0 && discountRow) {
        discountRow.style.display = 'flex';
        if (couponCodeEl) couponCodeEl.textContent = couponCode;
        if (discountDisplay) discountDisplay.textContent = '-' + formatCurrency(discount);
    } else if (discountRow) {
        discountRow.style.display = 'none';
    }
    if (cartTotalDisplay) cartTotalDisplay.textContent = formatCurrency(finalTotal);

    updatePaymentUI();
});

// Xử lý nút ĐẶT HÀNG (UC-06)
document.getElementById('btn-place-order').addEventListener('click', () => {
    const user = getCartUser();
    if (!user) {
        alert('Vui lòng đăng nhập trước khi đặt hàng!');
        window.location.href = '../html/dangnhap.html';
        return;
    }

    const form = document.getElementById('checkout-form');
    const formData = new FormData(form);
    const name = (formData.get('name') || '').trim();
    const phone = (formData.get('phone') || '').trim();
    const email = (formData.get('email') || '').trim();
    const address = (formData.get('address') || '').trim();
    const note = (formData.get('note') || '').trim();
    const paymentEl = document.querySelector('input[name="payment"]:checked');
    const payment = paymentEl ? paymentEl.value : 'cod';
    const bank = payment === 'bank' ? (document.getElementById('bank-account').value || '').trim() : '';

    // Luồng thay thế 3.1/4.1 (UC-06): Kiểm tra hợp lệ thông tin giao hàng
    if (name.length < 2) {
        alert('Thông tin không hợp lệ, vui lòng nhập họ tên đầy đủ!');
        return;
    }
    if (!/^0[0-9]{9,10}$/.test(phone)) {
        alert('Thông tin không hợp lệ, số điện thoại phải bắt đầu bằng 0 và gồm 10-11 chữ số!');
        return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Thông tin không hợp lệ, định dạng email không đúng!');
        return;
    }
    if (address.length < 5) {
        alert('Thông tin không hợp lệ, vui lòng nhập địa chỉ giao hàng chi tiết!');
        return;
    }
    if (payment === 'bank' && !bank) {
        alert('Vui lòng nhập số tài khoản hoặc tên ngân hàng chuyển khoản của bạn!');
        return;
    }

    const cart = getCart();
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống! Vui lòng chọn sản phẩm trước khi đặt hàng.');
        window.location.href = '../html/giohang.html';
        return;
    }

    // Luồng chính bước 8 / Luồng thay thế 7.1-8.1 (UC-06): Kiểm tra tồn kho trước khi tạo đơn
    for (const item of cart) {
        const stock = getProductStock(item.id);
        const qty = parseInt(item.quantity, 10) || 1;
        if (stock <= 0) {
            alert(`Sản phẩm "${item.name}" hiện đã hết hàng! Vui lòng cập nhật lại giỏ hàng.`);
            window.location.href = '../html/giohang.html';
            return;
        }
        if (qty > stock) {
            alert(`Sản phẩm "${item.name}" chỉ còn ${stock} chiếc trong kho! Vui lòng cập nhật lại giỏ hàng.`);
            window.location.href = '../html/giohang.html';
            return;
        }
    }

    const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price) || 0) * (parseInt(item.quantity, 10) || 1), 0);
    const couponCode = getStoredCouponCode();
    const couponInfo = calculateCouponDiscount(subtotal, couponCode);
    const discount = couponInfo.valid ? couponInfo.discount : 0;
    const finalTotal = Math.max(0, subtotal - discount);

    const username = user.username || user.email || user.tailkhoan || 'guest';
    const orderId = "HQ" + Math.floor(100000 + Math.random() * 900000);
    const now = new Date();
    const orderDate = now.toLocaleDateString('vi-VN') + " " + now.toLocaleTimeString('vi-VN');

    const paymentLabelMap = {
        cod: 'Thanh toán tiền mặt khi nhận hàng',
        bank: 'Thanh toán qua chuyển khoản ngân hàng',
        tragop: 'Thanh toán trả góp'
    };

    const order = {
        id: orderId,
        username: username,
        date: orderDate,
        name: name,
        phone: phone,
        email: email,
        address: address,
        note: note + (discount > 0 ? ` [Mã giảm giá: ${couponCode} -${formatCurrency(discount)}]` : ''),
        payment: paymentLabelMap[payment] || paymentLabelMap.cod,
        paymentCode: payment,
        bank: bank,
        couponCode: discount > 0 ? couponCode : '',
        discount: discount,
        subtotal: subtotal,
        status: 'Chờ xác nhận',
        cart: cart,
        total: formatCurrency(finalTotal),
        totalNumber: finalTotal
    };

    // Lưu đơn hàng vào danh sách đơn hàng đã đặt
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Làm trống giỏ hàng và mã giảm giá của tài khoản sau khi đặt hàng thành công
    saveCart([]);
    setStoredCouponCode('');
    localStorage.removeItem('cartTotal');
    localStorage.removeItem('cartSubtotal');
    localStorage.removeItem('cartDiscount');
    localStorage.removeItem('cartTotalNumber');

    // Luồng thay thế 5.1 -> 6.1 (UC-06): Nếu chọn thanh toán trả góp -> chuyển sang UC-08 Đăng ký trả góp
    if (payment === 'tragop') {
        const itemsSummary = cart.map(i => `${i.name} (x${i.quantity})`).join(', ');
        localStorage.setItem('pendingInstallmentOrder', JSON.stringify({
            orderId: orderId,
            totalNumber: finalTotal,
            totalFormatted: formatCurrency(finalTotal),
            itemsSummary: itemsSummary,
            cart: cart,
            customer: { name, phone, email, address }
        }));
        alert(`Đơn hàng #${orderId} đã được tạo! Đang chuyển sang trang Đăng ký hồ sơ trả góp (UC-08)...`);
        window.location.href = `../html/muatragop.html?orderId=${orderId}#calculator`;
        return;
    }

    // Lưu thông tin hóa đơn cho trang in hóa đơn
    localStorage.setItem('invoiceData', JSON.stringify(order));
    alert(`Đặt hàng thành công! Mã đơn hàng của bạn là: #${orderId}. Đang chuyển đến trang in hóa đơn...`);
    window.location.href = 'inhoadon.html';
});
