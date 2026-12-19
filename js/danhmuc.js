// JAVASCRIPT CHO CÁC TRANG DANH MỤC SẢN PHẨM (UC-03: Tìm kiếm, Lọc mức giá, Phân trang, Tồn kho)

(function () {
    const ITEMS_PER_PAGE = 8;

    const SIDEBAR_LINKS = {
        'honda': '../html/sanphamhonda.html',
        'mô tô': '../html/xemotor.html',
        'vinfast': '../html/sanphamvinf.html',
        'xe máy 50cc': '../html/xe50cc.html',
        'xe nhập khẩu': '../html/xenhapkhau.html',
        'yamaha': '../html/sanphamyamaha.html'
    };

    function sanitizeKeyword(raw) {
        // Ngoại lệ 6.0A (UC-03): Từ khóa chứa ký tự không hợp lệ -> bỏ ký tự đó và tìm lại
        return String(raw || '').replace(/[<>$%^&*{}\[\]\\|~`]/g, '').trim().toLowerCase();
    }

    function parsePrice(itemEl) {
        const strongEl = itemEl.querySelector('.giaca strong') || itemEl.querySelector('.giaca');
        if (!strongEl) return 0;
        const digits = strongEl.textContent.replace(/[^0-9]/g, '');
        return parseInt(digits, 10) || 0;
    }

    function extractProductId(itemEl) {
        const cartIcon = itemEl.querySelector('.bx-cart[onclick]');
        if (!cartIcon) return '';
        const attr = cartIcon.getAttribute('onclick') || '';
        const match = attr.match(/id\s*:\s*['"]([^'"]+)['"]/);
        return match ? match[1] : '';
    }

    function enhanceSidebarLinks() {
        const sidebarItems = document.querySelectorAll('.sidebar .sidebar-box:first-child ul li');
        sidebarItems.forEach(li => {
            if (li.querySelector('a') || li.classList.contains('active')) return;
            const clone = li.cloneNode(true);
            const span = clone.querySelector('span');
            if (span) span.remove();
            const label = clone.textContent.trim().toLowerCase();
            if (SIDEBAR_LINKS[label]) {
                const countSpan = li.querySelector('span');
                const countHtml = countSpan ? countSpan.outerHTML : '';
                const textOnly = li.textContent.replace(countSpan ? countSpan.textContent : '', '').trim();
                li.innerHTML = `<a href="${SIDEBAR_LINKS[label]}">${textOnly} ${countHtml}</a>`;
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const productSection = document.querySelector('.product-section');
        const productList = document.querySelector('.product-list');
        if (!productSection || !productList) return;

        enhanceSidebarLinks();

        const rawItems = Array.from(productList.querySelectorAll('.product-item'));
        const products = rawItems.map((el, index) => {
            const pEl = el.querySelector('p');
            const name = pEl ? pEl.textContent.trim() : '';
            const price = parsePrice(el);
            const id = extractProductId(el);
            const stock = (typeof getProductStock === 'function' && id) ? getProductStock(id) : 10;

            if (stock <= 0) {
                const imgWrap = el.querySelector('.product-img');
                if (imgWrap && !imgWrap.querySelector('.out-of-stock-badge')) {
                    const badge = document.createElement('span');
                    badge.className = 'out-of-stock-badge';
                    badge.textContent = 'Hết hàng';
                    imgWrap.appendChild(badge);
                }
                const cartBtn = el.querySelector('.bx-cart');
                if (cartBtn) {
                    cartBtn.title = 'Sản phẩm đã hết hàng';
                    cartBtn.style.opacity = '0.45';
                    cartBtn.style.cursor = 'not-allowed';
                }
            }

            return { el, index, id, name, price, stock };
        });

        // Tạo thanh tìm kiếm & bộ lọc mức giá (UC-03)
        const toolbar = document.createElement('div');
        toolbar.className = 'catalog-toolbar';
        toolbar.innerHTML = `
            <div class="toolbar-controls">
                <div class="toolbar-search">
                    <i class='bx bx-search'></i>
                    <input type="text" id="cat-search-input" placeholder="Tìm theo tên xe trong danh mục...">
                </div>
                <select id="cat-price-filter" aria-label="Lọc theo mức giá">
                    <option value="all">Tất cả mức giá</option>
                    <option value="0-30">Dưới 30 triệu</option>
                    <option value="30-60">Từ 30 - 60 triệu</option>
                    <option value="60-150">Từ 60 - 150 triệu</option>
                    <option value="150+">Trên 150 triệu</option>
                </select>
                <select id="cat-sort" aria-label="Sắp xếp">
                    <option value="default">Sắp xếp mặc định</option>
                    <option value="price-asc">Giá: Thấp đến Cao</option>
                    <option value="price-desc">Giá: Cao đến Thấp</option>
                    <option value="name-asc">Tên: A → Z</option>
                </select>
            </div>
            <div class="toolbar-meta">
                <span id="cat-result-count"></span>
            </div>
        `;
        productList.parentNode.insertBefore(toolbar, productList);

        const emptyMsg = document.createElement('div');
        emptyMsg.id = 'cat-empty-msg';
        emptyMsg.className = 'catalog-empty-msg';
        emptyMsg.style.display = 'none';
        emptyMsg.innerHTML = `<i class='bx bx-search-alt'></i><p>Không tìm thấy sản phẩm phù hợp</p>`;
        productList.parentNode.insertBefore(emptyMsg, productList.nextSibling);

        const paginationEl = document.createElement('div');
        paginationEl.id = 'cat-pagination';
        paginationEl.className = 'catalog-pagination';
        emptyMsg.parentNode.insertBefore(paginationEl, emptyMsg.nextSibling);

        const searchInput = document.getElementById('cat-search-input');
        const priceFilter = document.getElementById('cat-price-filter');
        const sortSelect = document.getElementById('cat-sort');
        const countEl = document.getElementById('cat-result-count');
        const headerSearchInput = document.querySelector('.search-box input');

        let currentPage = 1;

        function matchPriceRange(price, range) {
            if (range === 'all') return true;
            const million = 1000000;
            if (range === '0-30') return price < 30 * million;
            if (range === '30-60') return price >= 30 * million && price <= 60 * million;
            if (range === '60-150') return price > 60 * million && price <= 150 * million;
            if (range === '150+') return price > 150 * million;
            return true;
        }

        function applyFilters(resetPage = true) {
            if (resetPage) currentPage = 1;

            const keyword = sanitizeKeyword(searchInput.value);
            const range = priceFilter.value;
            const sortBy = sortSelect.value;

            let filtered = products.filter(p => {
                const matchName = !keyword || p.name.toLowerCase().includes(keyword);
                const matchPrice = matchPriceRange(p.price, range);
                return matchName && matchPrice;
            });

            if (sortBy === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (sortBy === 'name-asc') {
                filtered.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
            } else {
                filtered.sort((a, b) => a.index - b.index);
            }

            // Ẩn tất cả trước
            products.forEach(p => {
                p.el.style.display = 'none';
            });

            if (filtered.length === 0) {
                emptyMsg.style.display = 'block';
                paginationEl.innerHTML = '';
                countEl.textContent = '0 sản phẩm';
                return;
            }

            emptyMsg.style.display = 'none';
            const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
            if (currentPage > totalPages) currentPage = totalPages;

            const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
            const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

            // Sắp xếp lại DOM theo thứ tự lọc và chỉ hiển thị trang hiện tại
            pageItems.forEach(p => {
                productList.appendChild(p.el);
                p.el.style.display = 'block';
            });

            countEl.textContent = `Hiển thị ${pageItems.length}/${filtered.length} sản phẩm (Trang ${currentPage}/${totalPages})`;
            renderPagination(totalPages);
        }

        function renderPagination(totalPages) {
            paginationEl.innerHTML = '';
            if (totalPages <= 1) return;

            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'page-btn';
            prevBtn.textContent = '‹ Trước';
            prevBtn.disabled = currentPage === 1;
            prevBtn.onclick = () => {
                currentPage--;
                applyFilters(false);
                productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            paginationEl.appendChild(prevBtn);

            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
                btn.textContent = String(i);
                btn.onclick = () => {
                    currentPage = i;
                    applyFilters(false);
                    productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                };
                paginationEl.appendChild(btn);
            }

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'page-btn';
            nextBtn.textContent = 'Sau ›';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.onclick = () => {
                currentPage++;
                applyFilters(false);
                productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            paginationEl.appendChild(nextBtn);
        }

        searchInput.addEventListener('input', () => applyFilters(true));
        priceFilter.addEventListener('change', () => applyFilters(true));
        sortSelect.addEventListener('change', () => applyFilters(true));

        if (headerSearchInput) {
            headerSearchInput.addEventListener('input', () => {
                searchInput.value = headerSearchInput.value;
                applyFilters(true);
            });
        }

        applyFilters(true);
    });
})();
