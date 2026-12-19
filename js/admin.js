// JAVASCRIPT PHÂN HỆ QUẢN TRỊ NỘI DUNG - BẢNG 3.1 (11 CHỨC NĂNG)

const ADMIN_DEFAULT_STOCK = {
    vinf01: 8, vinf02: 10, vinf03: 7, vinf04: 6, vinf05: 5, vinf06: 9,
    honda01: 10, honda02: 4, honda03: 9, honda04: 15, honda05: 8,
    yam01: 9, yam02: 11, yam03: 7,
    mt01: 5, mt02: 4, mt03: 2,
    '50cc01': 12, '50cc02': 10,
    nk01: 4, nk02: 5
};

const SEED_CATEGORIES = [
    { id: 'CAT01', name: 'VinFast', brand: 'VINFAST', status: 'Hoạt động' },
    { id: 'CAT02', name: 'Honda', brand: 'HONDA', status: 'Hoạt động' },
    { id: 'CAT03', name: 'Yamaha', brand: 'YAMAHA', status: 'Hoạt động' },
    { id: 'CAT04', name: 'Mô tô', brand: 'MÔ TÔ', status: 'Hoạt động' },
    { id: 'CAT05', name: 'Xe 50cc', brand: 'XE 50CC', status: 'Hoạt động' },
    { id: 'CAT06', name: 'Xe nhập khẩu', brand: 'NHẬP KHẨU', status: 'Hoạt động' }
];

const SEED_PRODUCTS = [
    { id: 'vinf01', name: 'VinFast THEON S', category: 'VinFast', price: 50000000, image: '../img/vinf/theon-s-1.jpg', specs: '7100W, Pin LFP 3.5 kWh, ABS 2 kênh', stock: 8 },
    { id: 'vinf02', name: 'VinFast FELIZ', category: 'VinFast', price: 17000000, image: '../img/vinf/FELIZ-2023.jpg', specs: '1200W, Quãng đường 90km/lần sạc', stock: 10 },
    { id: 'vinf03', name: 'VinFast FELIZ S', category: 'VinFast', price: 24000000, image: '../img/vinf/feliz-s-2-1.jpg', specs: '1800W, Pin LFP 198km/lần sạc', stock: 7 },
    { id: 'honda01', name: 'HONDA AIR BLADE 160', category: 'Honda', price: 52900000, image: '../img/honda/airblade-160.jpg', specs: 'eSP+ 156.9cc, Phanh ABS, Smartkey', stock: 10 },
    { id: 'honda02', name: 'HONDA SH 350i', category: 'Honda', price: 148000000, image: '../img/honda/sh-350i.jpg', specs: '329cc, HSTC, Phanh ABS 2 kênh', stock: 4 },
    { id: 'honda05', name: 'HONDA WINNER X 150', category: 'Honda', price: 46900000, image: '../img/honda/winner-x-1.jpg', specs: '149.1cc DOHC, 6 cấp, ABS', stock: 8 },
    { id: 'yam01', name: 'YAMAHA EXCITER 155 VVA ABS', category: 'Yamaha', price: 54900000, image: '../img/yamaha/Exciter-155-VVA-Cyan-ABS_004-300x252.png', specs: '155.1cc VVA, 6 cấp, ABS', stock: 9 },
    { id: 'mt02', name: 'KAWASAKI Z900', category: 'Mô tô', price: 320000000, image: '../img/moto/z900.jpg', specs: '948cc 4 xi-lanh, 125 PS, ABS', stock: 4 },
    { id: '50cc01', name: 'CANDY HERMOSA 50CC', category: 'Xe 50cc', price: 7900000, image: '../img/50cc/CANDY-HERMOSA-QUANG-PHUONG.png', specs: '49.5cc, không cần bằng lái', stock: 12 },
    { id: 'nk01', name: 'KAWASAKI Z650 ABS', category: 'Xe nhập khẩu', price: 220000000, image: '../img/moto/kw1.jpg', specs: '649cc 2 xi-lanh, nhập khẩu', stock: 4 }
];

const SEED_NEWS = [
    { id: 'TT01', title: 'Top 6 Dòng Xe Máy Tốt, Ít Hỏng Vặt Và Dễ Bảo Dưỡng Nhất Hiện Nay', type: 'Tin tức', date: '30/05/2026', visible: true, summary: 'Tiêu chí chọn xe bền bỉ, tiết kiệm nhiên liệu cho người đi làm.' },
    { id: 'TT02', title: 'So Sánh Xe Số Và Xe Tay Ga: Nên Chọn Loại Xe Nào Phù Hợp Với Bạn?', type: 'Tin tức', date: '30/05/2026', visible: true, summary: 'Phân tích ưu nhược điểm giữa xe số và xe tay ga.' },
    { id: 'KM01', title: 'VINFAST KHỞI ĐỘNG SỰ KIỆN ĐỔI XĂNG LẤY ĐIỆN', type: 'Khuyến mãi', date: '30/05/2026', visible: true, summary: 'Ưu đãi đặc biệt khi chuyển đổi sang xe máy điện VinFast.' },
    { id: 'KM02', title: 'Honda Việt Nam triển khai khuyến mại Chốt xế liền tay', type: 'Khuyến mãi', date: '19/05/2026', visible: true, summary: 'Tặng ngay phiếu thay dầu và gói bảo dưỡng định kỳ.' }
];

const SEED_SUPPLIERS = [
    { id: 'NCC01', name: 'Công ty TNHH Kinh doanh Thương mại & Dịch vụ VinFast', phone: '1900232389', email: 'doitac@vinfast.vn', address: 'Khu kinh tế Đình Vũ - Cát Hải, Hải Phòng', locked: false },
    { id: 'NCC02', name: 'Công ty Honda Việt Nam - Chi nhánh Miền Bắc', phone: '18008001', email: 'partner@honda.com.vn', address: 'Phúc Thắng, Phúc Yên, Vĩnh Phúc', locked: false },
    { id: 'NCC03', name: 'Công ty TNHH Yamaha Motor Việt Nam', phone: '18001588', email: 'dealer@yamaha-motor.com.vn', address: 'Trung Giã, Sóc Sơn, Hà Nội', locked: false },
    { id: 'NCC04', name: 'Kawasaki Motors Vietnam Import', phone: '02838229999', email: 'import@kawasaki-vn.com', address: 'Quận 7, TP. Hồ Chí Minh', locked: false }
];

const SEED_IMPORTS = [
    { id: 'PN202601', date: '15/11/2026', supplierId: 'NCC01', supplierName: 'Công ty TNHH Kinh doanh Thương mại & Dịch vụ VinFast', productId: 'vinf01', productName: 'VinFast THEON S', quantity: 5, importPrice: 44000000, totalAmount: 220000000, status: 'Đã nhập kho' },
    { id: 'PN202602', date: '18/11/2026', supplierId: 'NCC02', supplierName: 'Công ty Honda Việt Nam - Chi nhánh Miền Bắc', productId: 'honda01', productName: 'HONDA AIR BLADE 160', quantity: 4, importPrice: 47000000, totalAmount: 188000000, status: 'Đã nhập kho' }
];

const SEED_STAFF = [
    { id: 'staff_admin', username: 'admin', fullname: 'Đặng Hồng Quân (Quản trị viên)', email: 'admin@hqmotor.vn', role: 'Quản trị viên', password: 'admin123', locked: false, createdAt: '2026-10-01' },
    { id: 'staff_nv1', username: 'nhanvien', fullname: 'Nguyễn Minh Tuấn (Nhân viên)', email: 'nhanvien@hqmotor.vn', role: 'Nhân viên', password: 'nv123456', locked: false, createdAt: '2026-10-10' }
];

const SECTION_META = {
    dashboard: { title: 'Tổng quan hệ thống', sub: 'Số liệu nhanh toàn bộ cửa hàng Hồng Quân Motor' },
    orders: { title: 'Quản lý đơn hàng', sub: 'Xem danh sách, xác nhận đơn, cập nhật giao hàng và hủy đơn' },
    customers: { title: 'Quản lý khách hàng', sub: 'Tra cứu khách hàng, xem lịch sử mua hàng, khóa/mở tài khoản' },
    installments: { title: 'Quản lý trả góp', sub: 'Thẩm định duyệt/từ chối hồ sơ và theo dõi thanh toán các kỳ' },
    news: { title: 'Quản lý tin tức & khuyến mãi', sub: 'Thêm, sửa, xóa và ẩn/hiện bài viết tin tức khuyến mãi' },
    categories: { title: 'Quản lý danh mục & hãng xe', sub: 'Quản lý các dòng xe, danh mục và hãng phân phối (Quản trị viên)' },
    products: { title: 'Quản lý sản phẩm', sub: 'Cập nhật giá bán, hình ảnh, thông số kỹ thuật và tồn kho (Quản trị viên)' },
    suppliers: { title: 'Quản lý nhà cung cấp', sub: 'Thêm, sửa, khóa/mở, xóa nhà cung cấp xe máy (Quản trị viên)' },
    imports: { title: 'Quản lý nhập hàng', sub: 'Lập phiếu nhập từ nhà cung cấp và tự động cập nhật tồn kho (Quản trị viên)' },
    reports: { title: 'Thống kê báo cáo', sub: 'Doanh thu, đơn hàng, sản phẩm bán chạy và xuất báo cáo Excel/PDF (Quản trị viên)' },
    roles: { title: 'Phân quyền tài khoản', sub: 'Tạo tài khoản nhân viên, gán vai trò và khóa/xóa tài khoản (Quản trị viên)' }
};

let currentAdmin = null;

function formatCurrency(val) {
    if (typeof val === 'string' && val.includes('₫')) {
        val = parseFloat(val.replace(/[^0-9]/g, '')) || 0;
    }
    const num = parseFloat(val) || 0;
    return Math.round(num).toLocaleString('vi-VN') + '₫';
}

function parseMoneyNumber(val) {
    if (typeof val === 'number') return val;
    return parseFloat(String(val || '0').replace(/[^0-9]/g, '')) || 0;
}

function getStore(key, seed) {
    let data = JSON.parse(localStorage.getItem(key));
    if (!Array.isArray(data)) {
        data = JSON.parse(JSON.stringify(seed));
        localStorage.setItem(key, JSON.stringify(data));
    }
    return data;
}

function setStore(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getStockMap() {
    let map = JSON.parse(localStorage.getItem('productStock'));
    if (!map || typeof map !== 'object') {
        map = { ...ADMIN_DEFAULT_STOCK };
        localStorage.setItem('productStock', JSON.stringify(map));
    }
    return map;
}

function updateProductStock(productId, delta) {
    const map = getStockMap();
    const cur = map[productId] !== undefined ? parseInt(map[productId], 10) : (ADMIN_DEFAULT_STOCK[productId] ?? 10);
    map[productId] = Math.max(0, cur + delta);
    localStorage.setItem('productStock', JSON.stringify(map));

    const products = getStore('catalogProducts', SEED_PRODUCTS);
    const prod = products.find(p => p.id === productId);
    if (prod) {
        prod.stock = map[productId];
        setStore('catalogProducts', products);
    }
    return map[productId];
}

function setProductStockExact(productId, qty) {
    const map = getStockMap();
    map[productId] = Math.max(0, parseInt(qty, 10) || 0);
    localStorage.setItem('productStock', JSON.stringify(map));
}

function getOrders() {
    let orders = JSON.parse(localStorage.getItem('orders'));
    if (!Array.isArray(orders)) {
        orders = [
            {
                id: 'HQ928314',
                username: 'quandg',
                date: '20/11/2026 14:30:15',
                name: 'Đặng Hồng Quân',
                phone: '0938336601',
                email: 'quandg@gmail.com',
                address: 'Trung Đạo, TT. Yên Mỹ, Hưng Yên',
                note: 'Giao trong giờ hành chính',
                payment: 'Thanh toán tiền mặt khi nhận hàng',
                status: 'Chờ xác nhận',
                total: '50.000.000₫',
                totalNumber: 50000000,
                cart: [{ id: 'vinf01', name: 'VinFast THEON S', price: 50000000, quantity: 1, image: '../img/vinf/theon-s-1.jpg' }]
            },
            {
                id: 'HQ812049',
                username: 'quandg',
                date: '15/10/2026 09:15:00',
                name: 'Đặng Hồng Quân',
                phone: '0938336601',
                email: 'quandg@gmail.com',
                address: 'Trung Đạo, TT. Yên Mỹ, Hưng Yên',
                note: '',
                payment: 'Thanh toán qua chuyển khoản ngân hàng',
                status: 'Đã hoàn thành',
                total: '46.900.000₫',
                totalNumber: 46900000,
                cart: [{ id: 'honda05', name: 'HONDA WINNER X 150', price: 46900000, quantity: 1, image: '../img/honda/winner-x-1.jpg' }]
            }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    return orders;
}

function getCustomers() {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const hasDefault = users.some(u => (u.username || '').toLowerCase() === 'quandg' || (u.email || '').toLowerCase() === 'quandg@gmail.com');
    if (!hasDefault) {
        users.unshift({
            username: 'quandg',
            fullname: 'Đặng Hồng Quân',
            email: 'quandg@gmail.com',
            phone: '0938336601',
            address: 'Trung Đạo, TT. Yên Mỹ, Hưng Yên',
            password: '123',
            locked: false,
            createdAt: '2026-10-01T08:00:00.000Z'
        });
        localStorage.setItem('users', JSON.stringify(users));
    }
    return users;
}

function getInstallments() {
    let apps = JSON.parse(localStorage.getItem('installmentApplications'));
    if (!Array.isArray(apps)) {
        apps = [
            {
                id: 'TG910245',
                orderId: 'HQ928314',
                username: 'quandg',
                productName: 'VinFast THEON S',
                vehiclePrice: 50000000,
                downPayment: 15000000,
                loanAmount: 35000000,
                termMonths: 12,
                interestRate: 0.8,
                monthlyPayment: 3196667,
                fullName: 'Đặng Hồng Quân',
                phone: '0938336601',
                cccd: '033202001234',
                occupation: 'Nhân viên văn phòng',
                monthlyIncome: 15000000,
                bank: 'techcombank',
                status: 'Đã duyệt',
                rejectReason: '',
                paidPeriods: [1, 2],
                createdAt: '20/11/2026 15:00:00'
            }
        ];
        localStorage.setItem('installmentApplications', JSON.stringify(apps));
    }
    return apps;
}

function isAdminRole() {
    return currentAdmin && currentAdmin.role === 'Quản trị viên';
}

function switchSection(sectionId) {
    const meta = SECTION_META[sectionId];
    if (!meta) return;

    const navItem = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
    if (navItem && navItem.classList.contains('admin-only') && !isAdminRole()) {
        alert('Chức năng này chỉ dành cho Quản trị viên! Tài khoản Nhân viên chỉ được truy cập Đơn hàng, Khách hàng, Trả góp và Tin tức.');
        return;
    }

    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.toggle('active', el.dataset.section === sectionId);
    });
    document.querySelectorAll('.tab-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === `sec-${sectionId}`);
    });

    document.getElementById('page-heading').textContent = meta.title;
    document.getElementById('page-subheading').textContent = meta.sub;

    refreshSection(sectionId);
}

function refreshSection(sectionId) {
    switch (sectionId) {
        case 'dashboard': renderDashboard(); break;
        case 'orders': renderOrdersTable(); break;
        case 'customers': renderCustomersTable(); break;
        case 'installments': renderInstallmentsTable(); break;
        case 'news': renderNewsTable(); break;
        case 'categories': renderCategoriesTable(); break;
        case 'products': renderProductsTable(); break;
        case 'suppliers': renderSuppliersTable(); break;
        case 'imports': renderImportsTable(); break;
        case 'reports': renderReports(); break;
        case 'roles': renderStaffTable(); break;
    }
}

function openAdminModal(title, html) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    document.getElementById('adminModal').style.display = 'flex';
}

function closeAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
}

function adminLogout() {
    if (!confirm('Bạn có chắc chắn muốn đăng xuất khỏi hệ thống quản trị?')) return;
    localStorage.removeItem('currentAdmin');
    window.location.href = 'dangnhap.html';
}

// ===== 0. DASHBOARD =====
function renderDashboard() {
    const orders = getOrders();
    const customers = getCustomers();
    const installments = getInstallments();
    const products = getStore('catalogProducts', SEED_PRODUCTS);

    const revenue = orders
        .filter(o => o.status !== 'Đã hủy')
        .reduce((sum, o) => sum + parseMoneyNumber(o.totalNumber || o.total), 0);
    const pendingOrders = orders.filter(o => o.status === 'Chờ xác nhận').length;
    const pendingApps = installments.filter(a => a.status === 'Chờ duyệt').length;

    if (isAdminRole()) {
        document.getElementById('dashboard-kpis').innerHTML = `
            <div class="kpi-card green"><div class="kpi-label">Tổng doanh thu (không tính hủy)</div><div class="kpi-value">${formatCurrency(revenue)}</div></div>
            <div class="kpi-card blue"><div class="kpi-label">Tổng đơn hàng / Chờ xác nhận</div><div class="kpi-value">${orders.length} đơn (${pendingOrders} chờ)</div></div>
            <div class="kpi-card orange"><div class="kpi-label">Hồ sơ trả góp chờ duyệt</div><div class="kpi-value">${pendingApps} / ${installments.length} hồ sơ</div></div>
            <div class="kpi-card"><div class="kpi-label">Khách hàng / Sản phẩm</div><div class="kpi-value">${customers.length} KH · ${products.length} xe</div></div>
        `;
    } else {
        document.getElementById('dashboard-kpis').innerHTML = `
            <div class="kpi-card blue"><div class="kpi-label">Tổng đơn hàng / Chờ xác nhận</div><div class="kpi-value">${orders.length} đơn (${pendingOrders} chờ)</div></div>
            <div class="kpi-card orange"><div class="kpi-label">Hồ sơ trả góp chờ duyệt</div><div class="kpi-value">${pendingApps} / ${installments.length} hồ sơ</div></div>
            <div class="kpi-card"><div class="kpi-label">Khách hàng đã đăng ký</div><div class="kpi-value">${customers.length} khách hàng</div></div>
        `;
    }

    const recentOrdersHtml = orders.slice(0, 5).map(o => `
        <div class="mini-list-row">
            <div><strong>#${o.id}</strong> — ${o.name}<br><small style="color:#666">${o.date}</small></div>
            <div style="text-align:right"><strong>${o.total}</strong><br>${getOrderBadge(o.status)}</div>
        </div>
    `).join('') || '<p style="color:#777">Chưa có đơn hàng.</p>';
    document.getElementById('dash-recent-orders').innerHTML = recentOrdersHtml;

    const pendingList = installments.filter(a => a.status === 'Chờ duyệt').slice(0, 5);
    const instHtml = pendingList.map(a => `
        <div class="mini-list-row">
            <div><strong>#${a.id}</strong> — ${a.fullName}<br><small style="color:#666">${a.productName}</small></div>
            <div style="text-align:right"><strong>${formatCurrency(a.loanAmount)}</strong><br><span class="badge badge-pending">Chờ duyệt</span></div>
        </div>
    `).join('') || '<p style="color:#777">Không có hồ sơ trả góp chờ duyệt.</p>';
    document.getElementById('dash-pending-installments').innerHTML = instHtml;
}

// ===== 2. QUẢN LÝ ĐƠN HÀNG =====
function getOrderBadge(status) {
    if (status === 'Chờ xác nhận') return `<span class="badge badge-pending">${status}</span>`;
    if (status === 'Đang giao hàng') return `<span class="badge badge-shipping">${status}</span>`;
    if (status === 'Đã hoàn thành') return `<span class="badge badge-done">${status}</span>`;
    return `<span class="badge badge-cancel">${status}</span>`;
}

function renderOrdersTable() {
    const query = (document.getElementById('order-search').value || '').trim().toLowerCase();
    const statusFilter = document.getElementById('order-status-filter').value;
    const orders = getOrders().filter(o => {
        const matchStatus = statusFilter === 'all' || o.status === statusFilter;
        const matchQuery = !query || (o.id || '').toLowerCase().includes(query) ||
            (o.name || '').toLowerCase().includes(query) || (o.phone || '').includes(query);
        return matchStatus && matchQuery;
    });

    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = orders.map(o => `
        <tr>
            <td><strong>#${o.id}</strong></td>
            <td>${o.date || ''}</td>
            <td>${o.name}<br><small style="color:#666">${o.phone}</small></td>
            <td>${o.payment || 'Tiền mặt'}</td>
            <td><strong style="color:#e62e2e">${o.total}</strong></td>
            <td>${getOrderBadge(o.status)}</td>
            <td class="actions-cell">
                <button class="btn-sm" onclick="viewOrderDetail('${o.id}')">Chi tiết</button>
                ${o.status === 'Chờ xác nhận' ? `<button class="btn-success" onclick="changeOrderStatus('${o.id}', 'Đang giao hàng')">Xác nhận & Giao</button>` : ''}
                ${o.status === 'Đang giao hàng' ? `<button class="btn-info" onclick="changeOrderStatus('${o.id}', 'Đã hoàn thành')">Hoàn thành</button>` : ''}
                ${(o.status === 'Chờ xác nhận' || o.status === 'Đang giao hàng') ? `<button class="btn-danger" onclick="changeOrderStatus('${o.id}', 'Đã hủy')">Hủy đơn</button>` : ''}
            </td>
        </tr>
    `).join('') || `<tr><td colspan="7" style="text-align:center;color:#777">Không có đơn hàng phù hợp.</td></tr>`;
}

function changeOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const oldStatus = order.status;
    // Quy tắc UC-06: Số lượng tồn kho chỉ bị trừ khi nhân viên xác nhận đơn
    if (oldStatus === 'Chờ xác nhận' && newStatus === 'Đang giao hàng' && !order.stockDeducted) {
        (order.cart || []).forEach(item => {
            updateProductStock(item.id, -(parseInt(item.quantity, 10) || 1));
        });
        order.stockDeducted = true;
    }
    if (newStatus === 'Đã hủy' && order.stockDeducted) {
        (order.cart || []).forEach(item => {
            updateProductStock(item.id, parseInt(item.quantity, 10) || 1);
        });
        order.stockDeducted = false;
    }

    order.status = newStatus;
    setStore('orders', orders);
    renderOrdersTable();
    renderDashboard();
}

function viewOrderDetail(orderId) {
    const order = getOrders().find(o => o.id === orderId);
    if (!order) return;
    const itemsHtml = (order.cart || []).map(i => `
        <div class="mini-list-row">
            <span>${i.name} × ${i.quantity}</span>
            <strong>${formatCurrency((parseFloat(i.price) || 0) * (parseInt(i.quantity, 10) || 1))}</strong>
        </div>
    `).join('');

    openAdminModal(`Chi tiết đơn hàng #${order.id}`, `
        <p><strong>Khách hàng:</strong> ${order.name} — ${order.phone}</p>
        <p><strong>Email:</strong> ${order.email || 'Không có'}</p>
        <p><strong>Địa chỉ:</strong> ${order.address}</p>
        <p><strong>Thanh toán:</strong> ${order.payment} ${order.bank ? '(TK: ' + order.bank + ')' : ''}</p>
        <p><strong>Ghi chú:</strong> ${order.note || 'Không có'}</p>
        <p><strong>Trạng thái:</strong> ${order.status}</p>
        <hr style="margin:12px 0">
        <h4>Sản phẩm đặt mua</h4>
        ${itemsHtml}
        <div class="mini-list-row" style="font-size:16px"><strong>Tổng cộng:</strong><strong style="color:#e62e2e">${order.total}</strong></div>
    `);
}

// ===== 3. QUẢN LÝ KHÁCH HÀNG =====
function renderCustomersTable() {
    const query = (document.getElementById('customer-search').value || '').trim().toLowerCase();
    const orders = getOrders();
    const customers = getCustomers().filter(u => {
        if (!query) return true;
        return (u.username || '').toLowerCase().includes(query) ||
            (u.fullname || '').toLowerCase().includes(query) ||
            (u.email || '').toLowerCase().includes(query) ||
            (u.phone || '').includes(query);
    });

    const tbody = document.getElementById('customers-tbody');
    tbody.innerHTML = customers.map(u => {
        const orderCount = orders.filter(o =>
            (o.username || '').toLowerCase() === (u.username || '').toLowerCase() ||
            (u.email && (o.email || '').toLowerCase() === u.email.toLowerCase())
        ).length;
        const badge = u.locked
            ? `<span class="badge badge-cancel">Đang khóa</span>`
            : `<span class="badge badge-done">Hoạt động</span>`;

        return `
            <tr>
                <td><strong>${u.username || ''}</strong></td>
                <td>${u.fullname || ''}</td>
                <td>${u.email || ''}</td>
                <td>${u.phone || 'Chưa cập nhật'}</td>
                <td>${orderCount} đơn</td>
                <td>${badge}</td>
                <td class="actions-cell">
                    <button class="btn-sm" onclick="viewCustomerDetail('${u.username}')">Chi tiết & Lịch sử</button>
                    <button class="${u.locked ? 'btn-success' : 'btn-danger'}" onclick="toggleCustomerLock('${u.username}')">
                        ${u.locked ? 'Mở khóa' : 'Khóa TK'}
                    </button>
                </td>
            </tr>
        `;
    }).join('') || `<tr><td colspan="7" style="text-align:center;color:#777">Không tìm thấy khách hàng.</td></tr>`;
}

function toggleCustomerLock(username) {
    const customers = getCustomers();
    const user = customers.find(u => u.username === username);
    if (!user) return;
    user.locked = !user.locked;
    setStore('users', customers);
    renderCustomersTable();
}

function viewCustomerDetail(username) {
    const user = getCustomers().find(u => u.username === username);
    if (!user) return;
    const history = getOrders().filter(o =>
        (o.username || '').toLowerCase() === (user.username || '').toLowerCase() ||
        (user.email && (o.email || '').toLowerCase() === user.email.toLowerCase())
    );
    const historyHtml = history.map(o => `
        <div class="mini-list-row">
            <span>#${o.id} (${o.date}) — ${o.status}</span>
            <strong>${o.total}</strong>
        </div>
    `).join('') || '<p style="color:#777">Khách hàng chưa có đơn hàng nào.</p>';

    openAdminModal(`Khách hàng: ${user.fullname}`, `
        <p><strong>Tài khoản:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Điện thoại:</strong> ${user.phone || 'Chưa cập nhật'}</p>
        <p><strong>Địa chỉ:</strong> ${user.address || 'Chưa cập nhật'}</p>
        <p><strong>Trạng thái:</strong> ${user.locked ? 'Đang bị khóa' : 'Hoạt động'}</p>
        <hr style="margin:12px 0">
        <h4>Lịch sử mua hàng (${history.length} đơn)</h4>
        ${historyHtml}
    `);
}

// ===== 4. QUẢN LÝ TRẢ GÓP =====
function getInstBadge(status) {
    if (status === 'Đã duyệt') return `<span class="badge badge-done">${status}</span>`;
    if (status === 'Từ chối') return `<span class="badge badge-cancel">${status}</span>`;
    return `<span class="badge badge-pending">${status}</span>`;
}

function renderInstallmentsTable() {
    const query = (document.getElementById('inst-search').value || '').trim().toLowerCase();
    const filter = document.getElementById('inst-status-filter').value;
    const apps = getInstallments().filter(a => {
        const matchStatus = filter === 'all' || a.status === filter;
        const matchQuery = !query || (a.id || '').toLowerCase().includes(query) ||
            (a.orderId || '').toLowerCase().includes(query) ||
            (a.fullName || '').toLowerCase().includes(query) ||
            (a.cccd || '').includes(query);
        return matchStatus && matchQuery;
    });

    const tbody = document.getElementById('installments-tbody');
    tbody.innerHTML = apps.map(a => {
        const paidCount = Array.isArray(a.paidPeriods) ? a.paidPeriods.length : 0;
        return `
            <tr>
                <td><strong>#${a.id}</strong><br><small>${a.orderId ? 'Đơn #' + a.orderId : 'Trực tiếp'}</small></td>
                <td>${a.fullName}<br><small>CCCD: ${a.cccd}</small></td>
                <td>${a.productName}</td>
                <td>${formatCurrency(a.loanAmount)}<br><small>${a.termMonths} tháng (${paidCount}/${a.termMonths} kỳ đã đóng)</small></td>
                <td>${String(a.bank || '').toUpperCase()}</td>
                <td>${getInstBadge(a.status)}</td>
                <td class="actions-cell">
                    <button class="btn-sm" onclick="viewInstallmentDetail('${a.id}')">Xem / Kỳ đóng</button>
                    ${a.status === 'Chờ duyệt' ? `<button class="btn-success" onclick="approveInstallment('${a.id}')">Duyệt</button>` : ''}
                    ${a.status === 'Chờ duyệt' ? `<button class="btn-danger" onclick="openRejectInstallmentModal('${a.id}')">Từ chối</button>` : ''}
                </td>
            </tr>
        `;
    }).join('') || `<tr><td colspan="7" style="text-align:center;color:#777">Không có hồ sơ trả góp nào.</td></tr>`;
}

function approveInstallment(appId) {
    const apps = getInstallments();
    const app = apps.find(a => a.id === appId);
    if (!app) return;
    app.status = 'Đã duyệt';
    app.rejectReason = '';
    if (!Array.isArray(app.paidPeriods)) app.paidPeriods = [];
    setStore('installmentApplications', apps);
    renderInstallmentsTable();
    renderDashboard();
}

function openRejectInstallmentModal(appId) {
    openAdminModal(`Từ chối hồ sơ #${appId}`, `
        <form class="modal-form" onsubmit="submitRejectInstallment(event, '${appId}')">
            <div class="form-group">
                <label>Lý do từ chối hồ sơ trả góp *</label>
                <textarea id="reject-reason-input" rows="3" placeholder="VD: Thu nhập chưa đáp ứng tỷ lệ chi trả kỳ hạn này..." required></textarea>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-danger">Xác nhận từ chối</button>
            </div>
        </form>
    `);
}

function submitRejectInstallment(e, appId) {
    e.preventDefault();
    const reason = document.getElementById('reject-reason-input').value.trim();
    const apps = getInstallments();
    const app = apps.find(a => a.id === appId);
    if (!app) return;
    app.status = 'Từ chối';
    app.rejectReason = reason;
    setStore('installmentApplications', apps);
    closeAdminModal();
    renderInstallmentsTable();
    renderDashboard();
}

function toggleInstallmentPeriod(appId, period) {
    const apps = getInstallments();
    const app = apps.find(a => a.id === appId);
    if (!app) return;
    if (!Array.isArray(app.paidPeriods)) app.paidPeriods = [];
    if (app.paidPeriods.includes(period)) {
        app.paidPeriods = app.paidPeriods.filter(p => p !== period);
    } else {
        app.paidPeriods.push(period);
    }
    setStore('installmentApplications', apps);
    viewInstallmentDetail(appId);
    renderInstallmentsTable();
}

function viewInstallmentDetail(appId) {
    const app = getInstallments().find(a => a.id === appId);
    if (!app) return;
    const paid = Array.isArray(app.paidPeriods) ? app.paidPeriods : [];
    const term = parseInt(app.termMonths, 10) || 12;
    let periodsHtml = '';
    if (app.status === 'Đã duyệt') {
        periodsHtml = `<hr style="margin:12px 0"><h4>Theo dõi thanh toán ${term} kỳ (${paid.length}/${term} đã đóng)</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:8px;">`;
        for (let i = 1; i <= term; i++) {
            const isPaid = paid.includes(i);
            periodsHtml += `
                <button type="button" class="${isPaid ? 'btn-success' : 'btn-sm'}" style="justify-content:center" onclick="toggleInstallmentPeriod('${app.id}', ${i})">
                    Kỳ ${i}: ${isPaid ? 'Đã đóng' : 'Chưa đóng'}
                </button>
            `;
        }
        periodsHtml += `</div>`;
    }

    openAdminModal(`Hồ sơ trả góp #${app.id}`, `
        <p><strong>Khách hàng:</strong> ${app.fullName} — SĐT: ${app.phone} — CCCD: ${app.cccd}</p>
        <p><strong>Nghề nghiệp / Thu nhập:</strong> ${app.occupation} (${formatCurrency(app.monthlyIncome)}/tháng)</p>
        <p><strong>Sản phẩm:</strong> ${app.productName} ${app.orderId ? '(Đơn #' + app.orderId + ')' : ''}</p>
        <p><strong>Giá xe:</strong> ${formatCurrency(app.vehiclePrice)} | <strong>Trả trước:</strong> ${formatCurrency(app.downPayment)} | <strong>Vay:</strong> ${formatCurrency(app.loanAmount)}</p>
        <p><strong>Kỳ hạn:</strong> ${term} tháng (${app.interestRate}%/tháng) — <strong>Trả dự kiến:</strong> ${formatCurrency(app.monthlyPayment)}/tháng</p>
        <p><strong>Trạng thái:</strong> ${app.status}</p>
        ${app.rejectReason ? `<p style="color:#dc3545"><strong>Lý do từ chối:</strong> ${app.rejectReason}</p>` : ''}
        ${periodsHtml}
    `);
}

// ===== 5. QUẢN LÝ TIN TỨC =====
function renderNewsTable() {
    const query = (document.getElementById('news-search').value || '').trim().toLowerCase();
    const typeFilter = document.getElementById('news-type-filter').value;
    const list = getStore('newsItems', SEED_NEWS).filter(n => {
        const matchType = typeFilter === 'all' || n.type === typeFilter;
        const matchQuery = !query || n.title.toLowerCase().includes(query);
        return matchType && matchQuery;
    });

    document.getElementById('news-tbody').innerHTML = list.map(n => `
        <tr>
            <td><strong>${n.id}</strong></td>
            <td>${n.title}</td>
            <td>${n.type}</td>
            <td>${n.date}</td>
            <td><span class="badge ${n.visible ? 'badge-done' : 'badge-cancel'}">${n.visible ? 'Đang hiện' : 'Đang ẩn'}</span></td>
            <td class="actions-cell">
                <button class="btn-sm" onclick="openNewsModal('${n.id}')">Sửa</button>
                <button class="btn-warning" onclick="toggleNewsVisible('${n.id}')">${n.visible ? 'Ẩn' : 'Hiện'}</button>
                <button class="btn-danger" onclick="deleteNews('${n.id}')">Xóa</button>
            </td>
        </tr>
    `).join('') || `<tr><td colspan="6" style="text-align:center;color:#777">Chưa có bài viết.</td></tr>`;
}

function openNewsModal(editId) {
    const list = getStore('newsItems', SEED_NEWS);
    const item = editId ? list.find(n => n.id === editId) : null;
    openAdminModal(item ? `Sửa bài viết ${item.id}` : 'Thêm tin tức / khuyến mãi', `
        <form class="modal-form" onsubmit="saveNewsItem(event, '${editId || ''}')">
            <div class="form-group">
                <label>Tiêu đề *</label>
                <input type="text" id="news-title" value="${item ? item.title : ''}" required>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label>Loại bài viết</label>
                    <select id="news-type">
                        <option value="Tin tức" ${item && item.type === 'Tin tức' ? 'selected' : ''}>Tin tức</option>
                        <option value="Khuyến mãi" ${item && item.type === 'Khuyến mãi' ? 'selected' : ''}>Khuyến mãi</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Ngày đăng</label>
                    <input type="text" id="news-date" value="${item ? item.date : new Date().toLocaleDateString('vi-VN')}" required>
                </div>
            </div>
            <div class="form-group">
                <label>Tóm tắt nội dung</label>
                <textarea id="news-summary" rows="3">${item ? (item.summary || '') : ''}</textarea>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-primary">Lưu bài viết</button>
            </div>
        </form>
    `);
}

function saveNewsItem(e, editId) {
    e.preventDefault();
    const list = getStore('newsItems', SEED_NEWS);
    const payload = {
        id: editId || ('TT' + Math.floor(10 + Math.random() * 90)),
        title: document.getElementById('news-title').value.trim(),
        type: document.getElementById('news-type').value,
        date: document.getElementById('news-date').value.trim(),
        summary: document.getElementById('news-summary').value.trim(),
        visible: true
    };
    if (editId) {
        const idx = list.findIndex(n => n.id === editId);
        if (idx !== -1) list[idx] = { ...list[idx], ...payload };
    } else {
        list.unshift(payload);
    }
    setStore('newsItems', list);
    closeAdminModal();
    renderNewsTable();
}

function toggleNewsVisible(id) {
    const list = getStore('newsItems', SEED_NEWS);
    const item = list.find(n => n.id === id);
    if (!item) return;
    item.visible = !item.visible;
    setStore('newsItems', list);
    renderNewsTable();
}

function deleteNews(id) {
    if (!confirm('Xóa bài viết này?')) return;
    const list = getStore('newsItems', SEED_NEWS).filter(n => n.id !== id);
    setStore('newsItems', list);
    renderNewsTable();
}

// ===== 6. QUẢN LÝ DANH MỤC (ADMIN) =====
function renderCategoriesTable() {
    const query = (document.getElementById('cat-search').value || '').trim().toLowerCase();
    const products = getStore('catalogProducts', SEED_PRODUCTS);
    const cats = getStore('categoriesList', SEED_CATEGORIES).filter(c =>
        !query || c.name.toLowerCase().includes(query) || c.brand.toLowerCase().includes(query)
    );

    document.getElementById('categories-tbody').innerHTML = cats.map(c => {
        const count = products.filter(p => p.category.toLowerCase() === c.name.toLowerCase()).length;
        return `
            <tr>
                <td><strong>${c.id}</strong></td>
                <td>${c.name} <small style="color:#666">(${c.brand})</small></td>
                <td>${count} mẫu</td>
                <td><span class="badge badge-done">${c.status}</span></td>
                <td class="actions-cell">
                    <button class="btn-sm" onclick="openCategoryModal('${c.id}')">Sửa</button>
                    <button class="btn-danger" onclick="deleteCategory('${c.id}')">Xóa</button>
                </td>
            </tr>
        `;
    }).join('') || `<tr><td colspan="5" style="text-align:center;color:#777">Không có danh mục.</td></tr>`;
}

function openCategoryModal(editId) {
    const cats = getStore('categoriesList', SEED_CATEGORIES);
    const cat = editId ? cats.find(c => c.id === editId) : null;
    openAdminModal(cat ? `Sửa danh mục ${cat.id}` : 'Thêm danh mục / hãng xe', `
        <form class="modal-form" onsubmit="saveCategory(event, '${editId || ''}')">
            <div class="form-group">
                <label>Tên danh mục / Hãng xe *</label>
                <input type="text" id="cat-name" value="${cat ? cat.name : ''}" required>
            </div>
            <div class="form-group">
                <label>Mã hãng hiển thị *</label>
                <input type="text" id="cat-brand" value="${cat ? cat.brand : ''}" required>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-primary">Lưu danh mục</button>
            </div>
        </form>
    `);
}

function saveCategory(e, editId) {
    e.preventDefault();
    const cats = getStore('categoriesList', SEED_CATEGORIES);
    const name = document.getElementById('cat-name').value.trim();
    const brand = document.getElementById('cat-brand').value.trim().toUpperCase();
    if (editId) {
        const idx = cats.findIndex(c => c.id === editId);
        if (idx !== -1) { cats[idx].name = name; cats[idx].brand = brand; }
    } else {
        cats.push({ id: 'CAT' + String(cats.length + 1).padStart(2, '0'), name, brand, status: 'Hoạt động' });
    }
    setStore('categoriesList', cats);
    closeAdminModal();
    renderCategoriesTable();
}

function deleteCategory(id) {
    if (!confirm('Xóa danh mục này?')) return;
    setStore('categoriesList', getStore('categoriesList', SEED_CATEGORIES).filter(c => c.id !== id));
    renderCategoriesTable();
}

// ===== 7. QUẢN LÝ SẢN PHẨM (ADMIN) =====
function renderProductsTable() {
    const cats = getStore('categoriesList', SEED_CATEGORIES);
    const catFilterEl = document.getElementById('prod-cat-filter');
    const prevCat = catFilterEl.value;
    catFilterEl.innerHTML = `<option value="all">Tất cả hãng / danh mục</option>` +
        cats.map(c => `<option value="${c.name}" ${prevCat === c.name ? 'selected' : ''}>${c.name}</option>`).join('');

    const query = (document.getElementById('prod-search').value || '').trim().toLowerCase();
    const catFilter = catFilterEl.value;
    const stockMap = getStockMap();

    const products = getStore('catalogProducts', SEED_PRODUCTS).filter(p => {
        const matchCat = catFilter === 'all' || p.category === catFilter;
        const matchQuery = !query || p.id.toLowerCase().includes(query) || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
        return matchCat && matchQuery;
    });

    document.getElementById('products-tbody').innerHTML = products.map(p => {
        const stock = stockMap[p.id] !== undefined ? stockMap[p.id] : p.stock;
        return `
            <tr>
                <td><strong>${p.id}</strong></td>
                <td><img src="${p.image || '../img/motorcycle.png'}" class="prod-thumb" onerror="this.src='../img/motorcycle.png'"></td>
                <td><strong>${p.name}</strong><br><small style="color:#666">${p.specs || ''}</small></td>
                <td>${p.category}</td>
                <td><strong style="color:#e62e2e">${formatCurrency(p.price)}</strong></td>
                <td><span class="badge ${stock > 0 ? 'badge-done' : 'badge-cancel'}">${stock} xe</span></td>
                <td class="actions-cell">
                    <button class="btn-sm" onclick="openProductModal('${p.id}')">Sửa</button>
                    <button class="btn-danger" onclick="deleteProduct('${p.id}')">Xóa</button>
                </td>
            </tr>
        `;
    }).join('') || `<tr><td colspan="7" style="text-align:center;color:#777">Không tìm thấy sản phẩm.</td></tr>`;
}

function openProductModal(editId) {
    const products = getStore('catalogProducts', SEED_PRODUCTS);
    const cats = getStore('categoriesList', SEED_CATEGORIES);
    const prod = editId ? products.find(p => p.id === editId) : null;
    const stockMap = getStockMap();
    const curStock = prod ? (stockMap[prod.id] !== undefined ? stockMap[prod.id] : prod.stock) : 5;

    openAdminModal(prod ? `Cập nhật sản phẩm ${prod.id}` : 'Thêm sản phẩm mới', `
        <form class="modal-form" onsubmit="saveProduct(event, '${editId || ''}')">
            <div class="form-grid">
                <div class="form-group">
                    <label>Mã sản phẩm *</label>
                    <input type="text" id="p-id" value="${prod ? prod.id : 'sp' + Math.floor(100 + Math.random() * 900)}" ${prod ? 'readonly' : ''} required>
                </div>
                <div class="form-group">
                    <label>Danh mục / Hãng *</label>
                    <select id="p-cat">${cats.map(c => `<option value="${c.name}" ${prod && prod.category === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}</select>
                </div>
                <div class="form-group full">
                    <label>Tên sản phẩm *</label>
                    <input type="text" id="p-name" value="${prod ? prod.name : ''}" required>
                </div>
                <div class="form-group">
                    <label>Giá bán (VNĐ) *</label>
                    <input type="number" id="p-price" value="${prod ? prod.price : 30000000}" min="0" required>
                </div>
                <div class="form-group">
                    <label>Số lượng tồn kho *</label>
                    <input type="number" id="p-stock" value="${curStock}" min="0" required>
                </div>
                <div class="form-group full">
                    <label>Đường dẫn hình ảnh</label>
                    <input type="text" id="p-image" value="${prod ? prod.image : '../img/motorcycle.png'}">
                </div>
                <div class="form-group full">
                    <label>Thông số kỹ thuật tóm tắt</label>
                    <textarea id="p-specs" rows="2">${prod ? (prod.specs || '') : ''}</textarea>
                </div>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-primary">Lưu sản phẩm</button>
            </div>
        </form>
    `);
}

function saveProduct(e, editId) {
    e.preventDefault();
    const products = getStore('catalogProducts', SEED_PRODUCTS);
    const id = document.getElementById('p-id').value.trim();
    const stock = parseInt(document.getElementById('p-stock').value, 10) || 0;
    const payload = {
        id,
        name: document.getElementById('p-name').value.trim(),
        category: document.getElementById('p-cat').value,
        price: parseFloat(document.getElementById('p-price').value) || 0,
        image: document.getElementById('p-image').value.trim() || '../img/motorcycle.png',
        specs: document.getElementById('p-specs').value.trim(),
        stock
    };
    if (editId) {
        const idx = products.findIndex(p => p.id === editId);
        if (idx !== -1) products[idx] = payload;
    } else {
        if (products.some(p => p.id === id)) {
            alert('Mã sản phẩm đã tồn tại!');
            return;
        }
        products.unshift(payload);
    }
    setStore('catalogProducts', products);
    setProductStockExact(id, stock);
    closeAdminModal();
    renderProductsTable();
}

function deleteProduct(id) {
    if (!confirm('Xóa sản phẩm này?')) return;
    setStore('catalogProducts', getStore('catalogProducts', SEED_PRODUCTS).filter(p => p.id !== id));
    renderProductsTable();
}

// ===== 8. QUẢN LÝ NHÀ CUNG CẤP (ADMIN) =====
function renderSuppliersTable() {
    const query = (document.getElementById('sup-search').value || '').trim().toLowerCase();
    const list = getStore('suppliersList', SEED_SUPPLIERS).filter(s =>
        !query || s.name.toLowerCase().includes(query) || s.phone.includes(query) || s.email.toLowerCase().includes(query)
    );
    document.getElementById('suppliers-tbody').innerHTML = list.map(s => `
        <tr>
            <td><strong>${s.id}</strong></td>
            <td>${s.name}</td>
            <td>${s.phone}</td>
            <td>${s.email}</td>
            <td>${s.address}</td>
            <td><span class="badge ${s.locked ? 'badge-cancel' : 'badge-done'}">${s.locked ? 'Đã khóa' : 'Hợp tác'}</span></td>
            <td class="actions-cell">
                <button class="btn-sm" onclick="openSupplierModal('${s.id}')">Sửa</button>
                <button class="${s.locked ? 'btn-success' : 'btn-warning'}" onclick="toggleSupplierLock('${s.id}')">${s.locked ? 'Mở' : 'Khóa'}</button>
                <button class="btn-danger" onclick="deleteSupplier('${s.id}')">Xóa</button>
            </td>
        </tr>
    `).join('') || `<tr><td colspan="7" style="text-align:center;color:#777">Không tìm thấy nhà cung cấp.</td></tr>`;
}

function openSupplierModal(editId) {
    const list = getStore('suppliersList', SEED_SUPPLIERS);
    const sup = editId ? list.find(s => s.id === editId) : null;
    openAdminModal(sup ? `Sửa nhà cung cấp ${sup.id}` : 'Thêm nhà cung cấp', `
        <form class="modal-form" onsubmit="saveSupplier(event, '${editId || ''}')">
            <div class="form-group"><label>Tên nhà cung cấp *</label><input type="text" id="sup-name" value="${sup ? sup.name : ''}" required></div>
            <div class="form-grid">
                <div class="form-group"><label>Điện thoại *</label><input type="text" id="sup-phone" value="${sup ? sup.phone : ''}" required></div>
                <div class="form-group"><label>Email *</label><input type="email" id="sup-email" value="${sup ? sup.email : ''}" required></div>
            </div>
            <div class="form-group"><label>Địa chỉ *</label><input type="text" id="sup-addr" value="${sup ? sup.address : ''}" required></div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-primary">Lưu nhà cung cấp</button>
            </div>
        </form>
    `);
}

function saveSupplier(e, editId) {
    e.preventDefault();
    const list = getStore('suppliersList', SEED_SUPPLIERS);
    const payload = {
        id: editId || ('NCC' + String(list.length + 1).padStart(2, '0')),
        name: document.getElementById('sup-name').value.trim(),
        phone: document.getElementById('sup-phone').value.trim(),
        email: document.getElementById('sup-email').value.trim(),
        address: document.getElementById('sup-addr').value.trim(),
        locked: false
    };
    if (editId) {
        const idx = list.findIndex(s => s.id === editId);
        if (idx !== -1) list[idx] = { ...list[idx], ...payload };
    } else {
        list.push(payload);
    }
    setStore('suppliersList', list);
    closeAdminModal();
    renderSuppliersTable();
}

function toggleSupplierLock(id) {
    const list = getStore('suppliersList', SEED_SUPPLIERS);
    const s = list.find(x => x.id === id);
    if (!s) return;
    s.locked = !s.locked;
    setStore('suppliersList', list);
    renderSuppliersTable();
}

function deleteSupplier(id) {
    if (!confirm('Xóa nhà cung cấp này?')) return;
    setStore('suppliersList', getStore('suppliersList', SEED_SUPPLIERS).filter(s => s.id !== id));
    renderSuppliersTable();
}

// ===== 9. QUẢN LÝ NHẬP HÀNG (ADMIN) =====
function renderImportsTable() {
    const query = (document.getElementById('imp-search').value || '').trim().toLowerCase();
    const list = getStore('importReceipts', SEED_IMPORTS).filter(r =>
        !query || r.id.toLowerCase().includes(query) || r.supplierName.toLowerCase().includes(query) || r.productName.toLowerCase().includes(query)
    );
    document.getElementById('imports-tbody').innerHTML = list.map(r => `
        <tr>
            <td><strong>#${r.id}</strong></td>
            <td>${r.date}</td>
            <td>${r.supplierName}</td>
            <td>${r.productName} <strong>(×${r.quantity})</strong></td>
            <td><strong style="color:#e62e2e">${formatCurrency(r.totalAmount)}</strong></td>
            <td><span class="badge ${r.status === 'Đã nhập kho' ? 'badge-done' : 'badge-cancel'}">${r.status}</span></td>
            <td class="actions-cell">
                <button class="btn-sm" onclick="viewImportDetail('${r.id}')">Xem</button>
                ${r.status === 'Đã nhập kho' ? `<button class="btn-danger" onclick="cancelImportReceipt('${r.id}')">Hủy phiếu</button>` : ''}
            </td>
        </tr>
    `).join('') || `<tr><td colspan="7" style="text-align:center;color:#777">Chưa có phiếu nhập hàng.</td></tr>`;
}

function openImportModal() {
    const suppliers = getStore('suppliersList', SEED_SUPPLIERS).filter(s => !s.locked);
    const products = getStore('catalogProducts', SEED_PRODUCTS);
    openAdminModal('Lập phiếu nhập hàng từ nhà cung cấp', `
        <form class="modal-form" onsubmit="createImportReceipt(event)">
            <div class="form-group">
                <label>Nhà cung cấp *</label>
                <select id="imp-sup">${suppliers.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select>
            </div>
            <div class="form-group">
                <label>Sản phẩm nhập *</label>
                <select id="imp-prod">${products.map(p => `<option value="${p.id}">${p.name} (Hiện tồn: ${getStockMap()[p.id] ?? p.stock})</option>`).join('')}</select>
            </div>
            <div class="form-grid">
                <div class="form-group"><label>Số lượng nhập *</label><input type="number" id="imp-qty" value="3" min="1" required></div>
                <div class="form-group"><label>Đơn giá nhập (VNĐ) *</label><input type="number" id="imp-price" value="40000000" min="0" required></div>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-primary">Lập phiếu & Cập nhật kho</button>
            </div>
        </form>
    `);
}

function createImportReceipt(e) {
    e.preventDefault();
    const supId = document.getElementById('imp-sup').value;
    const prodId = document.getElementById('imp-prod').value;
    const qty = parseInt(document.getElementById('imp-qty').value, 10) || 1;
    const price = parseFloat(document.getElementById('imp-price').value) || 0;

    const sup = getStore('suppliersList', SEED_SUPPLIERS).find(s => s.id === supId);
    const prod = getStore('catalogProducts', SEED_PRODUCTS).find(p => p.id === prodId);
    if (!sup || !prod) return;

    const list = getStore('importReceipts', SEED_IMPORTS);
    const receipt = {
        id: 'PN' + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString('vi-VN'),
        supplierId: sup.id,
        supplierName: sup.name,
        productId: prod.id,
        productName: prod.name,
        quantity: qty,
        importPrice: price,
        totalAmount: qty * price,
        status: 'Đã nhập kho'
    };

    list.unshift(receipt);
    setStore('importReceipts', list);
    updateProductStock(prod.id, qty);

    closeAdminModal();
    renderImportsTable();
    alert(`Đã lập phiếu nhập #${receipt.id} và cộng thêm ${qty} xe vào tồn kho!`);
}

function viewImportDetail(id) {
    const r = getStore('importReceipts', SEED_IMPORTS).find(x => x.id === id);
    if (!r) return;
    openAdminModal(`Phiếu nhập hàng #${r.id}`, `
        <p><strong>Ngày nhập:</strong> ${r.date}</p>
        <p><strong>Nhà cung cấp:</strong> ${r.supplierName}</p>
        <p><strong>Sản phẩm:</strong> ${r.productName}</p>
        <p><strong>Số lượng:</strong> ${r.quantity} xe</p>
        <p><strong>Đơn giá nhập:</strong> ${formatCurrency(r.importPrice)}</p>
        <p><strong>Tổng tiền:</strong> <strong style="color:#e62e2e">${formatCurrency(r.totalAmount)}</strong></p>
        <p><strong>Trạng thái:</strong> ${r.status}</p>
    `);
}

function cancelImportReceipt(id) {
    if (!confirm('Hủy phiếu nhập hàng này? Số lượng tồn kho đã nhập sẽ được trừ lại.')) return;
    const list = getStore('importReceipts', SEED_IMPORTS);
    const r = list.find(x => x.id === id);
    if (!r || r.status !== 'Đã nhập kho') return;
    r.status = 'Đã hủy';
    setStore('importReceipts', list);
    updateProductStock(r.productId, -r.quantity);
    renderImportsTable();
}

// ===== 10. THỐNG KÊ BÁO CÁO (ADMIN) =====
function getReportMetrics() {
    const orders = getOrders();
    const validOrders = orders.filter(o => o.status !== 'Đã hủy');
    const totalRevenue = validOrders.reduce((s, o) => s + parseMoneyNumber(o.totalNumber || o.total), 0);
    const completedRevenue = orders.filter(o => o.status === 'Đã hoàn thành').reduce((s, o) => s + parseMoneyNumber(o.totalNumber || o.total), 0);

    const salesMap = {};
    validOrders.forEach(o => {
        (o.cart || []).forEach(item => {
            if (!salesMap[item.name]) {
                salesMap[item.name] = { name: item.name, qty: 0, revenue: 0 };
            }
            const q = parseInt(item.quantity, 10) || 1;
            salesMap[item.name].qty += q;
            salesMap[item.name].revenue += (parseFloat(item.price) || 0) * q;
        });
    });

    const topProducts = Object.values(salesMap).sort((a, b) => b.qty - a.qty);
    return { orders, validOrders, totalRevenue, completedRevenue, topProducts };
}

function renderReports() {
    const { orders, validOrders, totalRevenue, completedRevenue, topProducts } = getReportMetrics();

    document.getElementById('report-kpis').innerHTML = `
        <div class="kpi-card green"><div class="kpi-label">Doanh thu ghi nhận (trừ đơn hủy)</div><div class="kpi-value">${formatCurrency(totalRevenue)}</div></div>
        <div class="kpi-card blue"><div class="kpi-label">Doanh thu đã hoàn thành</div><div class="kpi-value">${formatCurrency(completedRevenue)}</div></div>
        <div class="kpi-card orange"><div class="kpi-label">Tổng số đơn hàng hợp lệ</div><div class="kpi-value">${validOrders.length} / ${orders.length} đơn</div></div>
    `;

    document.getElementById('report-top-products').innerHTML = topProducts.map((p, idx) => `
        <div class="mini-list-row">
            <span><strong>#${idx + 1}</strong> ${p.name} (${p.qty} xe)</span>
            <strong>${formatCurrency(p.revenue)}</strong>
        </div>
    `).join('') || '<p style="color:#777">Chưa có dữ liệu bán hàng.</p>';

    const statuses = ['Chờ xác nhận', 'Đang giao hàng', 'Đã hoàn thành', 'Đã hủy'];
    document.getElementById('report-order-breakdown').innerHTML = statuses.map(st => {
        const count = orders.filter(o => o.status === st).length;
        return `<div class="mini-list-row"><span>${getOrderBadge(st)}</span><strong>${count} đơn</strong></div>`;
    }).join('');
}

function exportReportCSV() {
    const { orders } = getReportMetrics();
    const rows = [['Ma don', 'Ngay dat', 'Khach hang', 'SDT', 'Thanh toan', 'Trang thai', 'Tong tien']];
    orders.forEach(o => {
        rows.push([
            o.id,
            o.date || '',
            o.name || '',
            o.phone || '',
            o.payment || '',
            o.status || '',
            parseMoneyNumber(o.totalNumber || o.total)
        ]);
    });
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bao-cao-doanh-thu-hqmotor-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function exportReportPDF() {
    window.print();
}

// ===== 11. PHÂN QUYỀN TÀI KHOẢN (ADMIN) =====
function renderStaffTable() {
    const query = (document.getElementById('staff-search').value || '').trim().toLowerCase();
    const staff = getStore('staffAccounts', SEED_STAFF).filter(s =>
        !query || s.username.toLowerCase().includes(query) || s.fullname.toLowerCase().includes(query) || s.email.toLowerCase().includes(query)
    );
    document.getElementById('staff-tbody').innerHTML = staff.map(s => `
        <tr>
            <td><strong>${s.username}</strong></td>
            <td>${s.fullname}</td>
            <td>${s.email}</td>
            <td><span class="badge ${s.role === 'Quản trị viên' ? 'badge-role-admin' : 'badge-role-staff'}">${s.role}</span></td>
            <td><span class="badge ${s.locked ? 'badge-cancel' : 'badge-done'}">${s.locked ? 'Đã khóa' : 'Hoạt động'}</span></td>
            <td class="actions-cell">
                <button class="btn-sm" onclick="toggleStaffRole('${s.id}')">Đổi vai trò</button>
                <button class="${s.locked ? 'btn-success' : 'btn-warning'}" onclick="toggleStaffLock('${s.id}')">${s.locked ? 'Mở khóa' : 'Khóa'}</button>
                ${s.username !== 'admin' ? `<button class="btn-danger" onclick="deleteStaff('${s.id}')">Xóa</button>` : ''}
            </td>
        </tr>
    `).join('');
}

function openStaffModal() {
    openAdminModal('Tạo tài khoản nhân viên / quản trị', `
        <form class="modal-form" onsubmit="createStaffAccount(event)">
            <div class="form-grid">
                <div class="form-group"><label>Tên đăng nhập *</label><input type="text" id="st-user" required></div>
                <div class="form-group"><label>Vai trò *</label><select id="st-role"><option value="Nhân viên">Nhân viên</option><option value="Quản trị viên">Quản trị viên</option></select></div>
                <div class="form-group"><label>Họ tên *</label><input type="text" id="st-name" required></div>
                <div class="form-group"><label>Email *</label><input type="email" id="st-email" required></div>
                <div class="form-group full"><label>Mật khẩu *</label><input type="password" id="st-pass" minlength="6" required></div>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-sm" onclick="closeAdminModal()">Hủy</button>
                <button type="submit" class="btn-primary">Tạo tài khoản</button>
            </div>
        </form>
    `);
}

function createStaffAccount(e) {
    e.preventDefault();
    const list = getStore('staffAccounts', SEED_STAFF);
    const username = document.getElementById('st-user').value.trim().toLowerCase();
    if (list.some(s => s.username.toLowerCase() === username)) {
        alert('Tên đăng nhập đã tồn tại!');
        return;
    }
    list.push({
        id: 'staff_' + Date.now(),
        username,
        fullname: document.getElementById('st-name').value.trim(),
        email: document.getElementById('st-email').value.trim(),
        role: document.getElementById('st-role').value,
        password: document.getElementById('st-pass').value,
        locked: false,
        createdAt: new Date().toISOString().slice(0, 10)
    });
    setStore('staffAccounts', list);
    closeAdminModal();
    renderStaffTable();
}

function toggleStaffRole(id) {
    const list = getStore('staffAccounts', SEED_STAFF);
    const s = list.find(x => x.id === id);
    if (!s || s.username === 'admin') {
        alert('Không thể hạ quyền tài khoản admin gốc!');
        return;
    }
    s.role = s.role === 'Quản trị viên' ? 'Nhân viên' : 'Quản trị viên';
    setStore('staffAccounts', list);
    renderStaffTable();
}

function toggleStaffLock(id) {
    const list = getStore('staffAccounts', SEED_STAFF);
    const s = list.find(x => x.id === id);
    if (!s || s.username === 'admin') {
        alert('Không thể khóa tài khoản admin gốc!');
        return;
    }
    s.locked = !s.locked;
    setStore('staffAccounts', list);
    renderStaffTable();
}

function deleteStaff(id) {
    if (!confirm('Xóa tài khoản nhân viên này?')) return;
    setStore('staffAccounts', getStore('staffAccounts', SEED_STAFF).filter(s => s.id !== id));
    renderStaffTable();
}

// ===== KHỞI TẠO HỆ THỐNG QUẢN TRỊ =====
document.addEventListener('DOMContentLoaded', () => {
    currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
    if (!currentAdmin) {
        window.location.href = 'dangnhap.html';
        return;
    }

    document.getElementById('admin-fullname').textContent = currentAdmin.fullname || currentAdmin.username;
    document.getElementById('admin-role-badge').textContent = currentAdmin.role || 'Nhân viên';
    document.getElementById('admin-role-label').textContent = currentAdmin.role || 'Nhân viên';

    // Nếu là Nhân viên -> ẩn các chức năng chỉ dành cho Quản trị viên (Bảng 3.1)
    if (!isAdminRole()) {
        document.querySelectorAll('.admin-only').forEach(el => {
            el.style.display = 'none';
        });
    }

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            switchSection(item.dataset.section);
        });
    });

    const modalOverlay = document.getElementById('adminModal');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeAdminModal();
        });
    }

    renderDashboard();
});
