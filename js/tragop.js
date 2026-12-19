// JAVASCRIPT CHO TRANG TRẢ GÓP (UC-08: ĐĂNG KÝ TRẢ GÓP & XEM TRẠNG THÁI HỒ SƠ)

const INSTALLMENT_PRODUCTS = [
    { id: 'vinf01', name: 'VinFast THEON S', price: 50000000 },
    { id: 'vinf03', name: 'VinFast FELIZ S', price: 24000000 },
    { id: 'vinf04', name: 'VinFast KLARA S', price: 25000000 },
    { id: 'honda01', name: 'Honda AIR BLADE 160', price: 52900000 },
    { id: 'honda02', name: 'Honda SH 350i', price: 148000000 },
    { id: 'honda04', name: 'Honda VISION 110', price: 29900000 },
    { id: 'honda05', name: 'Honda WINNER X 150', price: 46900000 },
    { id: 'yam01', name: 'Yamaha EXCITER 155 VVA ABS', price: 54900000 },
    { id: 'mt02', name: 'KAWASAKI Z900', price: 320000000 },
    { id: '50cc01', name: 'Xe 50cc CANDY HERMOSA', price: 24500000 },
    { id: 'nk01', name: 'KAWASAKI Z650 ABS', price: 220000000 }
];

const ALLOWED_TERMS = [6, 12, 18, 24, 36];
const MIN_DOWNPAYMENT_RATIO = 0.10; // Tối thiểu 10% giá trị xe theo quy định cửa hàng
const MAX_DOWNPAYMENT_RATIO = 0.90; // Tối đa 90%

let selectedMonths = 12;
let linkedOrderId = '';
let lastCalcPlan = null;

function getTragopUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || JSON.parse(localStorage.getItem('user'));
}

function getTragopUsername(user) {
    if (!user) return '';
    return (user.username || user.email || user.tailkhoan || '').toLowerCase();
}

function formatVND(num) {
    return Math.round(num).toLocaleString('vi-VN') + '₫';
}

function getBankName(code) {
    const map = {
        acb: 'Ngân hàng ACB',
        vpbank: 'Ngân hàng VPBank',
        techcombank: 'Ngân hàng Techcombank',
        mcredit: 'Công ty tài chính MCredit',
        homecredit: 'Home Credit',
        hdsaison: 'HD SAISON'
    };
    return map[code] || code;
}

// Dữ liệu hồ sơ trả góp mẫu cho tài khoản demo quandg
function getAllInstallmentApplications() {
    let apps = JSON.parse(localStorage.getItem('installmentApplications'));
    if (!apps || !Array.isArray(apps)) {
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
                note: 'Hồ sơ mua xe trả góp kỳ hạn 12 tháng',
                status: 'Đã duyệt',
                rejectReason: '',
                createdAt: '20/11/2026 15:00:00'
            },
            {
                id: 'TG804112',
                orderId: null,
                username: 'quandg',
                productName: 'KAWASAKI Z900',
                vehiclePrice: 320000000,
                downPayment: 32000000,
                loanAmount: 288000000,
                termMonths: 6,
                interestRate: 1.5,
                monthlyPayment: 52320000,
                fullName: 'Đặng Hồng Quân',
                phone: '0938336601',
                cccd: '033202001234',
                occupation: 'Sinh viên',
                monthlyIncome: 6000000,
                bank: 'homecredit',
                note: 'Đăng ký thử gói 6 tháng',
                status: 'Từ chối',
                rejectReason: 'Thu nhập hàng tháng chưa đáp ứng tỷ lệ chi trả tối thiểu cho kỳ hạn 6 tháng. Vui lòng tăng tiền trả trước hoặc chọn kỳ hạn 24 - 36 tháng.',
                createdAt: '10/10/2026 10:20:00'
            }
        ];
        localStorage.setItem('installmentApplications', JSON.stringify(apps));
    }
    return apps;
}

function saveInstallmentApplications(apps) {
    localStorage.setItem('installmentApplications', JSON.stringify(apps));
}

function getMyInstallmentApplications() {
    const user = getTragopUser();
    if (!user) return [];
    const currentUsername = getTragopUsername(user);
    const currentEmail = (user.email || '').toLowerCase();
    const currentPhone = (user.phone || '').trim();

    return getAllInstallmentApplications().filter(app => {
        const appUser = (app.username || '').toLowerCase();
        if (currentUsername && appUser === currentUsername) return true;
        if (currentEmail && appUser === currentEmail) return true;
        if (currentPhone && app.phone === currentPhone) return true;
        return false;
    });
}

// Điền danh sách xe vào dropdown
function populateProductDropdown() {
    const select = document.getElementById('chonXeTraGop');
    if (!select) return;
    select.innerHTML = '<option value="">-- Chọn mẫu xe tại cửa hàng hoặc tự nhập giá --</option>';
    INSTALLMENT_PRODUCTS.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `${p.name} - ${formatVND(p.price)}`;
        opt.dataset.price = p.price;
        opt.dataset.name = p.name;
        select.appendChild(opt);
    });

    select.addEventListener('change', () => {
        const selectedOpt = select.options[select.selectedIndex];
        if (selectedOpt && selectedOpt.dataset.price) {
            const price = parseFloat(selectedOpt.dataset.price);
            document.getElementById('giaXe').value = price;
            document.getElementById('traHang').value = Math.round(price * 0.2); // Gợi ý 20%
            const hoSoSp = document.getElementById('hoSoSanPham');
            if (hoSoSp && !linkedOrderId) {
                hoSoSp.value = selectedOpt.dataset.name;
            }
            capNhatPhanTram();
            tinhTraGop(false);
        }
    });
}

// Khởi tạo ngữ cảnh từ đơn hàng (nếu chuyển từ thanhtoan.html sang)
function initOrderContext() {
    const params = new URLSearchParams(window.location.search);
    const urlOrderId = params.get('orderId');
    const pendingOrder = JSON.parse(localStorage.getItem('pendingInstallmentOrder'));
    const orders = JSON.parse(localStorage.getItem('orders')) || [];

    let orderData = null;
    if (urlOrderId) {
        if (pendingOrder && pendingOrder.orderId === urlOrderId) {
            orderData = pendingOrder;
        } else {
            const foundOrder = orders.find(o => o.id === urlOrderId);
            if (foundOrder) {
                orderData = {
                    orderId: foundOrder.id,
                    totalNumber: foundOrder.totalNumber || parseFloat(String(foundOrder.total).replace(/[^0-9]/g, '')) || 0,
                    totalFormatted: foundOrder.total,
                    itemsSummary: (foundOrder.cart || []).map(i => `${i.name} (x${i.quantity})`).join(', '),
                    customer: {
                        name: foundOrder.name,
                        phone: foundOrder.phone
                    }
                };
            }
        }
    }

    const banner = document.getElementById('order-context-banner');
    const hoSoMaDon = document.getElementById('hoSoMaDon');
    const hoSoSanPham = document.getElementById('hoSoSanPham');

    if (orderData && orderData.orderId) {
        linkedOrderId = orderData.orderId;
        if (banner) {
            banner.style.display = 'flex';
            document.getElementById('ctx-order-id').textContent = '#' + orderData.orderId;
            document.getElementById('ctx-order-items').textContent = orderData.itemsSummary || 'Đơn hàng mua xe';
            document.getElementById('ctx-order-total').textContent = orderData.totalFormatted || formatVND(orderData.totalNumber);
        }

        if (orderData.totalNumber > 0) {
            document.getElementById('giaXe').value = orderData.totalNumber;
            document.getElementById('traHang').value = Math.round(orderData.totalNumber * 0.2);
        }

        if (hoSoMaDon) hoSoMaDon.value = orderData.orderId;
        if (hoSoSanPham) hoSoSanPham.value = orderData.itemsSummary || `Đơn hàng #${orderData.orderId}`;

        if (orderData.customer) {
            if (orderData.customer.name) document.getElementById('hoTen').value = orderData.customer.name;
            if (orderData.customer.phone) document.getElementById('soDienThoai').value = orderData.customer.phone;
        }

        capNhatPhanTram();
        tinhTraGop(false);
    }
}

// Tự động điền thông tin tài khoản nếu đã đăng nhập
function prefillLoggedUser() {
    const user = getTragopUser();
    if (!user) return;
    const hoTenEl = document.getElementById('hoTen');
    const sdtEl = document.getElementById('soDienThoai');
    if (hoTenEl && !hoTenEl.value && user.fullname) hoTenEl.value = user.fullname;
    if (sdtEl && !sdtEl.value && user.phone) sdtEl.value = user.phone;
}

// Cập nhật % trả trước & kiểm tra mức tối thiểu theo quy định (Luồng thay thế 3.1/4.1)
function capNhatPhanTram() {
    const giaXe = parseFloat(document.getElementById('giaXe').value) || 0;
    const traHang = parseFloat(document.getElementById('traHang').value) || 0;
    const hint = document.getElementById('phanTramTraTruoc');
    if (!hint) return;

    if (giaXe > 0) {
        const minMoney = Math.ceil(giaXe * MIN_DOWNPAYMENT_RATIO);
        const maxMoney = Math.floor(giaXe * MAX_DOWNPAYMENT_RATIO);
        if (traHang === 0) {
            hint.textContent = `Mức trả trước quy định: tối thiểu 10% (${formatVND(minMoney)})`;
            hint.style.color = '#f39c12';
            return;
        }
        const pct = ((traHang / giaXe) * 100).toFixed(1);
        if (traHang < minMoney) {
            hint.textContent = `Tương đương ${pct}% — Thấp hơn mức tối thiểu 10% (${formatVND(minMoney)})!`;
            hint.style.color = '#ff6b6b';
        } else if (traHang > maxMoney) {
            hint.textContent = `Tương đương ${pct}% — Vượt quá mức trả trước tối đa 90% (${formatVND(maxMoney)})!`;
            hint.style.color = '#ff6b6b';
        } else {
            hint.textContent = `Tương đương ${pct}% giá trị xe (Hợp lệ)`;
            hint.style.color = '#2ecc71';
        }
    } else {
        hint.textContent = '';
    }
}

function setDownpaymentPercent(percent) {
    const giaXe = parseFloat(document.getElementById('giaXe').value) || 0;
    if (giaXe <= 0) {
        alert('Vui lòng chọn xe hoặc nhập giá trị xe trước!');
        return;
    }
    document.getElementById('traHang').value = Math.round((giaXe * percent) / 100);
    capNhatPhanTram();
    tinhTraGop(false);
}

// Đồng bộ phương án vay vào Form Hồ sơ trả góp
function syncPlanToForm(plan) {
    lastCalcPlan = plan;
    const summaryBox = document.getElementById('loan-plan-summary');
    if (!summaryBox) return;

    if (!plan) {
        summaryBox.style.display = 'none';
        return;
    }

    summaryBox.style.display = 'grid';
    document.getElementById('sum-gia-xe').textContent = formatVND(plan.giaXe);
    document.getElementById('sum-tra-truoc').textContent = formatVND(plan.traHang);
    document.getElementById('sum-so-tien-vay').textContent = formatVND(plan.soTienVay);
    document.getElementById('sum-ky-han').textContent = `${plan.thoiHan} tháng (${plan.laiSuatPct}%/tháng)`;
    document.getElementById('sum-tra-thang').textContent = formatVND(plan.traThang1);
}

// Tính trả góp (UC-08 Bước 3-4 & Luồng thay thế 3.1-4.1)
function tinhTraGop(shouldScroll = true) {
    const giaXe = parseFloat(document.getElementById('giaXe').value);
    const traHang = parseFloat(document.getElementById('traHang').value) || 0;
    const laiSuatPct = parseFloat(document.getElementById('laiSuat').value);
    const laiSuat = (isNaN(laiSuatPct) ? 0 : laiSuatPct) / 100;
    const thoiHan = selectedMonths;

    if (!giaXe || giaXe <= 0) {
        if (shouldScroll) alert('Vui lòng nhập giá trị xe hợp lệ!');
        return null;
    }

    if (!ALLOWED_TERMS.includes(thoiHan)) {
        alert('Kỳ hạn trả góp không nằm trong danh sách quy định của cửa hàng (6, 12, 18, 24, 36 tháng)!');
        return null;
    }

    const minMoney = Math.ceil(giaXe * MIN_DOWNPAYMENT_RATIO);
    const maxMoney = Math.floor(giaXe * MAX_DOWNPAYMENT_RATIO);

    // Luồng thay thế 3.1 -> 4.1: Số tiền trả trước thấp hơn mức tối thiểu
    if (traHang < minMoney) {
        if (shouldScroll) {
            alert(`Số tiền trả trước thấp hơn mức tối thiểu theo quy định!\nMức trả trước tối thiểu là 10% giá trị xe (${formatVND(minMoney)}).`);
        }
        return null;
    }

    if (traHang > maxMoney) {
        if (shouldScroll) {
            alert(`Số tiền trả trước tối đa là 90% giá trị xe (${formatVND(maxMoney)}).`);
        }
        return null;
    }

    const soTienVay = giaXe - traHang;
    const tienGocThang = soTienVay / thoiHan;

    let tongLai = 0;
    let scheduleRows = '';
    let duNo = soTienVay;

    for (let i = 1; i <= thoiHan; i++) {
        const laiThang = duNo * laiSuat;
        const tongTraThang = tienGocThang + laiThang;
        tongLai += laiThang;
        duNo -= tienGocThang;
        if (duNo < 0.01) duNo = 0;

        scheduleRows += `
            <tr>
                <td>Tháng ${i}</td>
                <td>${formatVND(tienGocThang)}</td>
                <td>${formatVND(laiThang)}</td>
                <td><strong>${formatVND(tongTraThang)}</strong></td>
                <td>${formatVND(duNo)}</td>
            </tr>`;
    }

    const laiThang1 = soTienVay * laiSuat;
    const traThang1 = tienGocThang + laiThang1;

    document.getElementById('soTienVay').textContent = formatVND(soTienVay);
    document.getElementById('traHangThang').textContent = formatVND(traThang1);
    document.getElementById('laiHangThang').textContent = formatVND(laiThang1);
    document.getElementById('tongLai').textContent = formatVND(tongLai);
    document.getElementById('tongThanhToan').textContent = formatVND(soTienVay + tongLai);
    document.getElementById('thoiHanHienThi').textContent = thoiHan + ' tháng';

    document.getElementById('scheduleBody').innerHTML = scheduleRows;
    document.getElementById('scheduleSection').style.display = 'block';

    const plan = {
        giaXe,
        traHang,
        soTienVay,
        thoiHan,
        laiSuatPct: isNaN(laiSuatPct) ? 0 : laiSuatPct,
        traThang1,
        tongLai
    };
    syncPlanToForm(plan);

    if (shouldScroll) {
        document.getElementById('calcResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return plan;
}

// Gửi hồ sơ trả góp (UC-08 Bước 5-8 & Luồng thay thế 5.1-6.1 & Ngoại lệ 1.0A, 8.0A)
function nopHoSoTraGop(e) {
    e.preventDefault();

    // Ngoại lệ 1.0A: Khách hàng chưa đăng nhập -> yêu cầu đăng nhập
    const user = getTragopUser();
    if (!user) {
        alert('Vui lòng đăng nhập tài khoản khách hàng trước khi gửi hồ sơ trả góp!');
        window.location.href = '../html/dangnhap.html';
        return;
    }

    // Kiểm tra dữ liệu tính toán trả góp
    const plan = tinhTraGop(false);
    if (!plan) {
        alert('Vui lòng chọn xe/nhập giá trị xe và số tiền trả trước tối thiểu 10% ở công cụ tính trả góp trước khi gửi hồ sơ!');
        document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const hoSoMaDonEl = document.getElementById('hoSoMaDon');
    const hoSoSanPhamEl = document.getElementById('hoSoSanPham');
    const maDon = (hoSoMaDonEl ? hoSoMaDonEl.value : '').trim();
    const sanPham = (hoSoSanPhamEl ? hoSoSanPhamEl.value : '').trim();
    const hoTen = (document.getElementById('hoTen').value || '').trim();
    const soDienThoai = (document.getElementById('soDienThoai').value || '').trim();
    const soCCCD = (document.getElementById('soCCCD').value || '').trim();
    const ngheNghiep = (document.getElementById('ngheNghiep').value || '').trim();
    const thuNhap = parseFloat(document.getElementById('thuNhap').value);
    const nganHang = (document.getElementById('nganHang').value || '').trim();
    const noiDung = (document.getElementById('noiDung').value || '').trim();

    // Luồng thay thế 5.1 -> 6.1: Hồ sơ thiếu thông tin hoặc sai định dạng
    if (!sanPham) {
        alert('Hồ sơ chưa đầy đủ, vui lòng nhập hoặc chọn mẫu xe / đơn hàng cần trả góp!');
        return;
    }
    if (hoTen.length < 2) {
        alert('Hồ sơ chưa đầy đủ, vui lòng nhập họ và tên hợp lệ!');
        return;
    }
    if (!/^0[0-9]{9,10}$/.test(soDienThoai)) {
        alert('Hồ sơ sai định dạng: Số điện thoại phải bắt đầu bằng 0 và gồm 10-11 chữ số!');
        return;
    }
    if (!/^([0-9]{9}|[0-9]{12})$/.test(soCCCD)) {
        alert('Hồ sơ sai định dạng: Số CCCD/CMND phải gồm đúng 12 chữ số (hoặc 9 chữ số đối với CMND cũ)!');
        return;
    }
    if (!ngheNghiep) {
        alert('Hồ sơ chưa đầy đủ, vui lòng chọn hoặc nhập nghề nghiệp của bạn!');
        return;
    }
    if (isNaN(thuNhap) || thuNhap <= 0) {
        alert('Hồ sơ chưa đầy đủ, vui lòng nhập thu nhập hàng tháng hợp lệ!');
        return;
    }
    if (!nganHang) {
        alert('Hồ sơ chưa đầy đủ, vui lòng chọn ngân hàng hoặc công ty tài chính!');
        return;
    }

    // Quy tắc nghiệp vụ UC-08: Mỗi đơn hàng chỉ có một hồ sơ trả góp
    const allApps = getAllInstallmentApplications();
    if (maDon) {
        const duplicated = allApps.find(a => a.orderId && a.orderId.toUpperCase() === maDon.toUpperCase());
        if (duplicated) {
            alert(`Đơn hàng #${maDon} đã có hồ sơ trả góp (#${duplicated.id}). Theo quy định, mỗi đơn hàng chỉ được đăng ký một hồ sơ trả góp!`);
            return;
        }
    }

    const appId = 'TG' + Math.floor(100000 + Math.random() * 900000);
    const now = new Date();
    const createdAt = now.toLocaleDateString('vi-VN') + ' ' + now.toLocaleTimeString('vi-VN');

    const newApp = {
        id: appId,
        orderId: maDon || null,
        username: getTragopUsername(user) || 'guest',
        productName: sanPham,
        vehiclePrice: plan.giaXe,
        downPayment: plan.traHang,
        loanAmount: plan.soTienVay,
        termMonths: plan.thoiHan,
        interestRate: plan.laiSuatPct,
        monthlyPayment: Math.round(plan.traThang1),
        fullName: hoTen,
        phone: soDienThoai,
        cccd: soCCCD,
        occupation: ngheNghiep,
        monthlyIncome: thuNhap,
        bank: nganHang,
        note: noiDung,
        status: 'Chờ duyệt', // Postcondition 1 (UC-08)
        rejectReason: '',
        createdAt: createdAt
    };

    try {
        allApps.unshift(newApp);
        saveInstallmentApplications(allApps);
        localStorage.removeItem('pendingInstallmentOrder');
    } catch (err) {
        alert('Không thể gửi hồ sơ, vui lòng thử lại!');
        return;
    }

    // Hiển thị thông báo thành công
    const form = document.getElementById('dangKyForm');
    const success = document.getElementById('successMsg');
    const successIdEl = document.getElementById('success-app-id');
    if (successIdEl) successIdEl.textContent = '#' + appId;
    if (form) form.style.display = 'none';
    if (success) success.style.display = 'flex';

    renderInstallmentStatuses();

    setTimeout(() => {
        if (form) {
            form.style.display = 'block';
            form.reset();
            prefillLoggedUser();
            if (hoSoSanPhamEl) hoSoSanPhamEl.value = '';
            linkedOrderId = '';
            if (hoSoMaDonEl) hoSoMaDonEl.value = '';
            const ctxBanner = document.getElementById('order-context-banner');
            if (ctxBanner) ctxBanner.style.display = 'none';
        }
        if (success) success.style.display = 'none';
    }, 6000);
}

// Che bớt số CCCD để bảo mật khi hiển thị (UC-08: Hồ sơ vay được bảo mật)
function maskCCCD(cccd) {
    if (!cccd || cccd.length < 6) return cccd || '';
    return cccd.slice(0, 3) + '***' + cccd.slice(-3);
}

function getAppStatusBadge(status) {
    if (status === 'Đã duyệt') {
        return `<span class="app-status-badge approved"><i class='bx bx-check-circle'></i> Đã duyệt</span>`;
    }
    if (status === 'Từ chối') {
        return `<span class="app-status-badge rejected"><i class='bx bx-x-circle'></i> Từ chối</span>`;
    }
    return `<span class="app-status-badge pending"><i class='bx bx-time-five'></i> Chờ duyệt</span>`;
}

// Hiển thị danh sách hồ sơ trả góp của khách hàng (UC-08 Bước 9-10 & Luồng thay thế 9.1-10.1)
function renderInstallmentStatuses() {
    const container = document.getElementById('installment-status-list');
    const loginNotice = document.getElementById('status-login-notice');
    if (!container || !loginNotice) return;

    const user = getTragopUser();
    if (!user) {
        container.innerHTML = '';
        loginNotice.style.display = 'block';
        return;
    }

    loginNotice.style.display = 'none';
    const myApps = getMyInstallmentApplications();

    if (myApps.length === 0) {
        container.innerHTML = `
            <div class="status-empty">
                <i class='bx bx-folder-open'></i>
                <p>Bạn chưa có hồ sơ đăng ký trả góp nào.</p>
            </div>`;
        return;
    }

    container.innerHTML = myApps.map(app => {
        const orderBadge = app.orderId
            ? `<span class="app-order-tag">Đơn hàng: #${app.orderId}</span>`
            : `<span class="app-order-tag standalone">Đăng ký trực tiếp</span>`;

        const rejectBlock = (app.status === 'Từ chối')
            ? `<div class="app-reject-reason">
                   <i class='bx bx-error-circle'></i>
                   <div><strong>Lý do từ chối:</strong> ${app.rejectReason || 'Hồ sơ chưa đạt điều kiện thẩm định của đối tác tài chính.'}</div>
               </div>`
            : '';

        const paidCount = Array.isArray(app.paidPeriods) ? app.paidPeriods.length : 0;
        const paidNote = (app.status === 'Đã duyệt')
            ? `<div class="app-info-item"><span>Tiến độ đóng các kỳ:</span><strong style="color:#198754;">${paidCount}/${app.termMonths} kỳ đã thanh toán</strong></div>`
            : '';

        return `
            <div class="app-status-card">
                <div class="app-card-top">
                    <div class="app-card-ids">
                        <span class="app-id">Hồ sơ #${app.id}</span>
                        ${orderBadge}
                        <span class="app-date"><i class='bx bx-calendar'></i> ${app.createdAt}</span>
                    </div>
                    ${getAppStatusBadge(app.status)}
                </div>
                <div class="app-card-body">
                    <div class="app-info-item"><span>Sản phẩm / Đơn hàng:</span><strong>${app.productName}</strong></div>
                    <div class="app-info-item"><span>Giá trị xe:</span><strong>${formatVND(app.vehiclePrice)}</strong></div>
                    <div class="app-info-item"><span>Trả trước:</span><strong>${formatVND(app.downPayment)}</strong></div>
                    <div class="app-info-item"><span>Khoản vay:</span><strong>${formatVND(app.loanAmount)}</strong></div>
                    <div class="app-info-item"><span>Kỳ hạn & Lãi suất:</span><strong>${app.termMonths} tháng (${app.interestRate}%/tháng)</strong></div>
                    <div class="app-info-item"><span>Trả hàng tháng (dự kiến):</span><strong class="highlight-money">${formatVND(app.monthlyPayment)}</strong></div>
                    <div class="app-info-item"><span>Đơn vị tài chính:</span><strong>${getBankName(app.bank)}</strong></div>
                    <div class="app-info-item"><span>Người vay:</span><strong>${app.fullName} - CCCD: ${maskCCCD(app.cccd)}</strong></div>
                    <div class="app-info-item"><span>Nghề nghiệp / Thu nhập:</span><strong>${app.occupation} (${formatVND(app.monthlyIncome)}/tháng)</strong></div>
                    ${paidNote}
                </div>
                ${rejectBlock}
            </div>
        `;
    }).join('');
}

// Khởi tạo khi trang sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
    populateProductDropdown();
    prefillLoggedUser();
    initOrderContext();
    renderInstallmentStatuses();

    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMonths = parseInt(this.dataset.months, 10);
            if (parseFloat(document.getElementById('giaXe').value) > 0) {
                tinhTraGop(false);
            }
        });
    });

    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('laiSuat').value = this.dataset.rate;
            if (parseFloat(document.getElementById('giaXe').value) > 0) {
                tinhTraGop(false);
            }
        });
    });

    const giaXeInput = document.getElementById('giaXe');
    const traHangInput = document.getElementById('traHang');
    if (giaXeInput) giaXeInput.addEventListener('input', capNhatPhanTram);
    if (traHangInput) traHangInput.addEventListener('input', capNhatPhanTram);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && (e.target.id === 'giaXe' || e.target.id === 'traHang' || e.target.id === 'laiSuat')) {
            e.preventDefault();
            tinhTraGop(true);
        }
    });
});
