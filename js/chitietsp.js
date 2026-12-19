// Dữ liệu chi tiết sản phẩm cho cả 6 phân khúc:
// VinFast (vinf01), Yamaha (yam01), Honda (honda01), Mô tô (mt02), Xe 50cc (50cc01), Xe nhập khẩu (nk01)
const productDetailsData = {
    vinf01: {
        id: 'vinf01',
        name: 'VinFast THEON S',
        brand: 'VINFAST',
        brandLink: '../html/sanphamvinf.html',
        price: 50000000,
        priceText: '50.000.000 VNĐ',
        note: 'Giá đã bao gồm VAT, 01 bộ sạc.',
        images: [
            '../img/vinf/theon-s-1.jpg',
            '../img/vinf/theon-s-2.jpg',
            '../img/vinf/theon-s-3.jpg'
        ],
        thumbs: [
            '../img/vinf/theon-s-1-100x100.jpg',
            '../img/vinf/theon-s-2-naudo.jpg',
            '../img/vinf/theon-s-3-dentuyen.jpg'
        ],
        highlights: [
            'Công nghệ PAAK (Phone As A Key) cho khả năng điều khiển xe dễ dàng bằng một chạm qua ứng dụng điện thoại không cần chìa khóa.',
            'Tự động chẩn đoán và cảnh báo lỗi, tự động cập nhật phần mềm qua ứng dụng điện thoại, định vị xe (GPS) toàn cầu.',
            'Trang bị cảm biến tự động khởi động và tắt máy trong phạm vi một mét cùng hệ thống chống trộm thông minh.'
        ],
        featureImage: '../img/chitietsp/img-banner-info.webp',
        featuresLeft: [
            {
                icon: '../img/chitietsp/Shield.png',
                title: 'AN TOÀN',
                desc: 'Hệ thống phanh ABS tại cả bánh trước và sau, tăng khả năng chống trượt trong quá trình di chuyển, đảm bảo an toàn trên mọi địa hình.'
            },
            {
                icon: '../img/chitietsp/vehicle.png',
                title: 'ĐỘNG CƠ',
                desc: 'Động cơ điện đặt tại vị trí trung tâm, truyền động bằng dây xích, sản sinh công suất tối đa tới 7100W.'
            }
        ],
        featuresRight: [
            {
                icon: '../img/chitietsp/Battery.png',
                title: 'PIN LFP',
                desc: 'Công nghệ pin LFP vượt trội với hệ thống quản lý pin BMS giúp vận hành an toàn, ổn định và đạt quãng đường tới 150 km/lần sạc.'
            },
            {
                icon: '../img/chitietsp/Chip.png',
                title: 'CÔNG NGHỆ',
                desc: 'Trang bị công nghệ PAAK (Phone As A Key) hiện đại, kết nối HMI tích hợp eSIM và khóa thông minh Smartkey.'
            }
        ],
        gallery: [
            { img: '../img/chitietsp/part-1.webp', caption: 'Hệ thống đèn Full LED và đèn pha projector.' },
            { img: '../img/chitietsp/part-2.webp', caption: 'Cốp xe rộng tới 24 lít.' },
            { img: '../img/chitietsp/part-3.webp', caption: 'Quãng đường di chuyển 150 km cho 01 lần sạc theo điều kiện tiêu chuẩn.' },
            { img: '../img/chitietsp/part-4.webp', caption: 'Hệ thống phanh ABS 2 kênh Continental.' },
            { img: '../img/chitietsp/part-5.webp', caption: 'Động cơ trung tâm, truyền động dây xích, pin đặt dưới sàn để chân.' }
        ],
        specsColumns: [
            [
                ['Màu sắc', 'Đỏ đậm, Đen bóng, Trắng ngọc trai'],
                ['Thời gian sạc', 'Tiêu chuẩn khoảng 6 giờ'],
                ['Động cơ đặt giữa', 'Truyền động bằng dây xích'],
                ['Công suất danh định', '3500 W']
            ],
            [
                ['Giảm xóc', 'Giảm chấn thủy lực'],
                ['PIN', '01 Pin LFP'],
                ['Dung lượng PIN', '3.5 kWh'],
                ['Tốc độ tối đa', '99 km/h']
            ],
            [
                ['Công suất lớn nhất', '7100 W'],
                ['Trọng lượng', '145 kg bao gồm pin LFP'],
                ['Dài x Rộng x Cao', '1994 x 690 x 1150 mm'],
                ['Phanh trước và sau', 'Phanh đĩa ABS']
            ]
        ]
    },

    yam01: {
        id: 'yam01',
        name: 'YAMAHA EXCITER 155 VVA ABS',
        brand: 'YAMAHA',
        brandLink: '../html/sanphamyamaha.html',
        price: 54900000,
        priceText: '54.900.000 VNĐ',
        note: 'Giá đã bao gồm VAT, chưa bao gồm phí ra biển số.',
        images: [
            '../img/yamaha/Exciter-155-VVA-Cyan-ABS_004-300x252.png'
        ],
        highlights: [
            'Động cơ 155cc VVA van biến thiên thế hệ mới kết hợp hộp số 6 cấp và bộ ly hợp chống trượt Assist & Slipper Clutch.',
            'Hệ thống chống bó cứng phanh ABS 2 kênh giúp kiểm soát lực phanh tối ưu khi phanh gấp trên đường trơn trượt.',
            'Khóa thông minh Smartkey, màn hình LCD đa thông tin sắc nét và cổng sạc 12V tiện lợi.'
        ],
        featureImage: '../img/yamaha/Exciter-155-VVA-Cyan-ABS_004-300x252.png',
        featuresLeft: [
            {
                icon: '../img/chitietsp/Shield.png',
                title: 'AN TOÀN ABS',
                desc: 'Phanh đĩa thủy lực trước và sau kết hợp ABS giúp bánh xe không bị bó cứng khi phanh gấp ở tốc độ cao.'
            },
            {
                icon: '../img/chitietsp/vehicle.png',
                title: 'ĐỘNG CƠ 155 VVA',
                desc: 'Động cơ SOHC 4 van làm mát bằng dung dịch, công nghệ van biến thiên VVA cho lực kéo mạnh mẽ ở mọi dải tua.'
            }
        ],
        featuresRight: [
            {
                icon: '../img/chitietsp/Battery.png',
                title: 'TIẾT KIỆM NHIÊN LIỆU',
                desc: 'Hệ thống phun xăng điện tử FI tối ưu khả năng đốt cháy, bình xăng dung tích 5.4 lít cho hành trình dài.'
            },
            {
                icon: '../img/chitietsp/Chip.png',
                title: 'TIỆN ÍCH THÔNG MINH',
                desc: 'Trang bị Smartkey định vị xe, nút ngắt động cơ khẩn cấp và đồng hồ LCD kỹ thuật số thể thao.'
            }
        ],
        gallery: [],
        specsColumns: [
            [
                ['Loại động cơ', 'SOHC, 4 kỳ, 4 van, làm mát dung dịch'],
                ['Dung tích xi-lanh', '155.1 cc'],
                ['Công suất tối đa', '17.9 mã lực / 9.500 vòng/phút'],
                ['Mô-men xoắn cực đại', '14.4 Nm / 8.000 vòng/phút']
            ],
            [
                ['Hộp số', '6 cấp, côn tay'],
                ['Hệ thống nhiên liệu', 'Phun xăng điện tử FI'],
                ['Dung tích bình xăng', '5.4 lít'],
                ['Chiều cao yên', '795 mm']
            ],
            [
                ['Trọng lượng ướt', '123 kg'],
                ['Dài x Rộng x Cao', '1975 x 665 x 1085 mm'],
                ['Phanh trước / sau', 'Đĩa đơn thủy lực + ABS'],
                ['Giảm xóc trước', 'Ống lồng hành trình 100 mm']
            ]
        ]
    },

    honda01: {
        id: 'honda01',
        name: 'HONDA AIR BLADE 160',
        brand: 'HONDA',
        brandLink: '../html/sanphamhonda.html',
        price: 52900000,
        priceText: '52.900.000 VNĐ',
        note: 'Giá đã bao gồm VAT, bảo hành chính hãng 3 năm hoặc 30.000 km.',
        images: [
            '../img/honda/airblade-160.jpg'
        ],
        highlights: [
            'Động cơ eSP+ 4 van 156.9cc thế hệ mới vận hành êm ái, tăng tốc bứt phá và tiết kiệm nhiên liệu.',
            'Hệ thống phanh ABS cho bánh trước giúp ổn định thân xe khi phanh khẩn cấp hoặc đi đường mưa.',
            'Hộc chứa đồ dưới yên rộng 23.2 lít tích hợp đèn soi cốp và cổng sạc USB tiện dụng.'
        ],
        featureImage: '../img/honda/airblade-160.jpg',
        featuresLeft: [
            {
                icon: '../img/chitietsp/Shield.png',
                title: 'PHANH ABS BÁNH TRƯỚC',
                desc: 'Cảm biến tốc độ kết hợp bộ điều khiển ABS giúp hạn chế trượt bánh khi phanh đột ngột trên mặt đường trơn.'
            },
            {
                icon: '../img/chitietsp/vehicle.png',
                title: 'ĐỘNG CƠ eSP+ 4 VAN',
                desc: 'Dung tích 156.9cc làm mát bằng dung dịch, giảm ma sát tối đa và tăng hiệu suất vận hành vượt trội.'
            }
        ],
        featuresRight: [
            {
                icon: '../img/chitietsp/Battery.png',
                title: 'CỐP RỘNG & CỔNG USB',
                desc: 'Cốp 23.2 lít chứa vừa 2 mũ bảo hiểm nửa đầu, tích hợp cổng sạc USB loại A công suất 2.1A.'
            },
            {
                icon: '../img/chitietsp/Chip.png',
                title: 'KHÓA SMARTKEY',
                desc: 'Hệ thống khóa thông minh Honda SMART Key tích hợp báo động chống trộm và xác định vị trí xe.'
            }
        ],
        gallery: [],
        specsColumns: [
            [
                ['Loại động cơ', 'eSP+, 4 kỳ, 1 xi-lanh, làm mát dung dịch'],
                ['Dung tích xi-lanh', '156.9 cc'],
                ['Công suất tối đa', '11.2 kW / 8.000 vòng/phút'],
                ['Mô-men xoắn cực đại', '14.6 Nm / 6.500 vòng/phút']
            ],
            [
                ['Mức tiêu thụ nhiên liệu', '2.30 lít / 100 km'],
                ['Dung tích bình xăng', '4.4 lít'],
                ['Dung tích cốp xe', '23.2 lít'],
                ['Chiều cao yên', '775 mm']
            ],
            [
                ['Khối lượng bản thân', '114 kg'],
                ['Dài x Rộng x Cao', '1890 x 686 x 1116 mm'],
                ['Phanh trước', 'Đĩa thủy lực ABS'],
                ['Hệ thống đèn', 'Full LED trước và sau']
            ]
        ]
    },

    mt02: {
        id: 'mt02',
        name: 'KAWASAKI Z900',
        brand: 'MÔ TÔ',
        brandLink: '../html/xemotor.html',
        price: 320000000,
        priceText: '320.000.000 VNĐ',
        note: 'Giá đã bao gồm VAT.',
        images: [
            '../img/moto/z900.jpg',
            '../img/moto/z9002.jpg',
            '../img/moto/z9003.jpg'
        ],
        highlights: [
            'Công nghệ Ergo-fit cho phép tùy chỉnh vị trí điều khiển phù hợp với thể trạng người lái, mang lại tư thế lái thoải mái.',
            'Trang bị 4 chế độ lái (Rain, Road, Sport và Rider) cùng kiểm soát lực kéo KTRC tùy biến theo điều kiện đường.',
            'Màn hình màu TFT kết nối điện thoại thông minh qua ứng dụng Rideology theo dõi tình trạng xe và cảnh báo bảo dưỡng.'
        ],
        featureImage: '../img/moto/172047e5-ae84-4229-8e4b-2afc4428d94f.jpg',
        featuresLeft: [
            {
                icon: '../img/chitietsp/Shield.png',
                title: 'AN TOÀN',
                desc: 'Hệ thống phanh đĩa đôi 300 mm tích hợp ABS trước/sau và kiểm soát lực kéo KTRC đảm bảo độ bám đường tối đa.'
            },
            {
                icon: '../img/chitietsp/vehicle.png',
                title: 'ĐỘNG CƠ 948CC',
                desc: 'Động cơ 4 xi-lanh thẳng hàng DOHC 948cc sản sinh công suất cực đại 125 PS tại 9.500 vòng/phút.'
            }
        ],
        featuresRight: [
            {
                icon: '../img/chitietsp/Battery.png',
                title: 'THIẾT KẾ SUGOMI',
                desc: 'Phong cách Sugomi đặc trưng của Kawasaki với khung sườn ống thép Trellis nhẹ và đèn Full LED sắc sảo.'
            },
            {
                icon: '../img/chitietsp/Chip.png',
                title: 'CÔNG NGHỆ',
                desc: 'Màn hình TFT đa sắc kết nối Rideology, 4 chế độ lái linh hoạt và bộ ly hợp hỗ trợ chống trượt.'
            }
        ],
        gallery: [],
        specsColumns: [
            [
                ['Động cơ', '4 xi-lanh thẳng hàng, DOHC, 948 cc'],
                ['Công suất tối đa', '125 PS / 9.500 rpm'],
                ['Mô-men xoắn cực đại', '98.6 Nm / 7.700 rpm'],
                ['Hộp số', '6 cấp, côn tay']
            ],
            [
                ['Giảm xóc trước', 'Phuộc hành trình ngược USD 41 mm'],
                ['Giảm xóc sau', 'Horizontal Back-link tùy chỉnh'],
                ['Dung tích bình xăng', '17 lít'],
                ['Chiều cao yên', '820 mm']
            ],
            [
                ['Trọng lượng ướt', '212 kg'],
                ['Dài x Rộng x Cao', '2070 x 825 x 1080 mm'],
                ['Phanh trước', 'Đĩa đôi 300 mm ABS'],
                ['Phanh sau', 'Đĩa đơn 250 mm ABS']
            ]
        ]
    },

    '50cc01': {
        id: '50cc01',
        name: 'KYMCO CANDY HERMOSA 50CC',
        brand: 'XE 50CC',
        brandLink: '../html/xe50cc.html',
        price: 7900000,
        priceText: '7.900.000 VNĐ',
        note: 'Không cần bằng lái, phù hợp học sinh và sinh viên.',
        images: [
            '../img/50cc/CANDY-HERMOSA-QUANG-PHUONG.png'
        ],
        highlights: [
            'Động cơ 49.5cc vận hành nhẹ nhàng, tiết kiệm xăng và không yêu cầu bằng lái xe A1.',
            'Trang bị gạt chân chống nghiêng tự động tắt máy an toàn cùng nắp bình xăng đặt phía trước tiện lợi.',
            'Kiểu dáng thanh lịch, yên xe êm ái và cốp chứa đồ rộng rãi để vừa mũ bảo hiểm và vật dụng cá nhân.'
        ],
        featureImage: '../img/50cc/CANDY-HERMOSA-QUANG-PHUONG.png',
        featuresLeft: [
            {
                icon: '../img/chitietsp/Shield.png',
                title: 'AN TOÀN HỌC ĐƯỜNG',
                desc: 'Tốc độ tối đa phù hợp quy định xe dưới 50cc, tích hợp công tắc chân chống nghiêng tắt máy an toàn.'
            },
            {
                icon: '../img/chitietsp/vehicle.png',
                title: 'ĐỘNG CƠ 49.5CC',
                desc: 'Động cơ 4 thì làm mát bằng không khí bền bỉ, vận hành êm ái và dễ điều khiển trong đô thị.'
            }
        ],
        featuresRight: [
            {
                icon: '../img/chitietsp/Battery.png',
                title: 'TIẾT KIỆM XĂNG',
                desc: 'Mức tiêu hao nhiên liệu khoảng 1.8 - 2.0 lít/100 km, bình xăng 5.5 lít đổ đầy đi được cả tuần.'
            },
            {
                icon: '../img/chitietsp/Chip.png',
                title: 'TIỆN ÍCH ĐÔ THỊ',
                desc: 'Nắp bình xăng mở bằng ổ khóa trước không cần xuống xe, sàn để chân rộng và đèn định vị LED.'
            }
        ],
        gallery: [],
        specsColumns: [
            [
                ['Loại động cơ', '4 kỳ, 1 xi-lanh, làm mát không khí'],
                ['Dung tích xi-lanh', '49.5 cc'],
                ['Công suất tối đa', '2.7 kW / 8.500 vòng/phút'],
                ['Yêu cầu bằng lái', 'Không cần bằng lái']
            ],
            [
                ['Truyền động', 'Tự động vô cấp CVT'],
                ['Dung tích bình xăng', '5.5 lít'],
                ['Mức tiêu thụ nhiên liệu', '~1.9 lít / 100 km'],
                ['Chiều cao yên', '760 mm']
            ],
            [
                ['Trọng lượng khô', '100 kg'],
                ['Dài x Rộng x Cao', '1860 x 680 x 1130 mm'],
                ['Phanh trước / sau', 'Tang trống (cơ)'],
                ['Lốp xe', 'Không săm (Tubeless)']
            ]
        ]
    },

    nk01: {
        id: 'nk01',
        name: 'KAWASAKI Z650 ABS (NHẬP KHẨU)',
        brand: 'XE NHẬP KHẨU',
        brandLink: '../html/xenhapkhau.html',
        price: 220000000,
        priceText: '220.000.000 VNĐ',
        note: 'Xe nhập khẩu nguyên chiếc, giá đã bao gồm VAT.',
        images: [
            '../img/moto/kw1.jpg'
        ],
        highlights: [
            'Xe nhập khẩu nguyên chiếc với khối động cơ Parallel-Twin 649cc mạnh mẽ ở dải tua thấp và trung bình.',
            'Khung sườn dạng lưới mắt cáo Trellis trọng lượng siêu nhẹ giúp xe linh hoạt cả khi đi phố lẫn đường trường.',
            'Trang bị phanh ABS Bosch 2 kênh, màn hình màu TFT kết nối điện thoại và kiểm soát lực kéo KTRC.'
        ],
        featureImage: '../img/moto/kw1.jpg',
        featuresLeft: [
            {
                icon: '../img/chitietsp/Shield.png',
                title: 'AN TOÀN ABS BOSCH',
                desc: 'Phanh đĩa đôi cánh hoa phía trước 300 mm tích hợp ABS Bosch 2 kênh và kiểm soát lực kéo KTRC.'
            },
            {
                icon: '../img/chitietsp/vehicle.png',
                title: 'ĐỘNG CƠ 649CC',
                desc: 'Động cơ 2 xi-lanh song song DOHC 649cc cho phản hồi ga mượt mà, công suất 68 PS.'
            }
        ],
        featuresRight: [
            {
                icon: '../img/chitietsp/Battery.png',
                title: 'KHUNG TRELLIS NHẸ',
                desc: 'Trọng lượng ướt chỉ 188 kg kết hợp chiều cao yên 790 mm rất thân thiện với vóc dáng người Việt.'
            },
            {
                icon: '../img/chitietsp/Chip.png',
                title: 'MÀN HÌNH TFT',
                desc: 'Bảng đồng hồ TFT 4.3 inch hiển thị sắc nét, hỗ trợ kết nối smartphone qua Rideology.'
            }
        ],
        gallery: [],
        specsColumns: [
            [
                ['Nguồn gốc', 'Nhập khẩu nguyên chiếc'],
                ['Động cơ', '2 xi-lanh song song, DOHC, 649 cc'],
                ['Công suất tối đa', '68 PS / 8.000 rpm'],
                ['Mô-men xoắn cực đại', '64 Nm / 6.700 rpm']
            ],
            [
                ['Hộp số', '6 cấp, Assist & Slipper Clutch'],
                ['Dung tích bình xăng', '15 lít'],
                ['Chiều cao yên', '790 mm'],
                ['Khoảng sáng gầm', '130 mm']
            ],
            [
                ['Trọng lượng ướt', '188 kg'],
                ['Dài x Rộng x Cao', '2055 x 765 x 1065 mm'],
                ['Phanh trước', 'Đĩa đôi 300 mm ABS'],
                ['Phanh sau', 'Đĩa đơn 220 mm ABS']
            ]
        ]
    }
};

let currentImageIndex = 0;
let currentImages = [];

function change_img(index) {
    if (!currentImages.length) return;
    currentImageIndex = index;
    const mainImg = document.getElementById('main-img');
    if (mainImg) {
        mainImg.src = currentImages[index];
    }
    const thumbs = document.querySelectorAll('#detail-thumbs img');
    thumbs.forEach((img, i) => {
        img.classList.toggle('active', i === index);
    });
}

function renderProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'vinf01';
    const product = productDetailsData[id] || productDetailsData['vinf01'];

    document.title = `${product.name} - Hồng Quân Motor`;

    // Breadcrumb
    const breadcrumbEl = document.getElementById('detail-breadcrumb');
    if (breadcrumbEl) {
        breadcrumbEl.innerHTML = `<a href="../html/Home.html">TRANG CHỦ</a> / <a href="${product.brandLink}">${product.brand}</a>`;
    }

    // Tên & mô tả nổi bật
    const nameEl = document.getElementById('detail-name');
    if (nameEl) nameEl.textContent = product.name;

    const highlightsEl = document.getElementById('detail-highlights');
    if (highlightsEl) {
        highlightsEl.innerHTML = product.highlights.map(item => `<li>${item}</li>`).join('');
    }

    // Giá & ghi chú
    const priceEl = document.getElementById('detail-price');
    if (priceEl) priceEl.textContent = product.priceText;

    const noteEl = document.getElementById('detail-note');
    const stock = typeof getProductStock === 'function' ? getProductStock(product.id) : 10;
    if (noteEl) {
        if (stock <= 0) {
            noteEl.innerHTML = `<span style="color:#dc3545;font-weight:bold;">Tình trạng: Hết hàng</span> — ${product.note}`;
        } else {
            noteEl.innerHTML = `<span style="color:#27ae60;font-weight:bold;">Còn hàng (${stock} xe)</span> — ${product.note}`;
        }
    }

    // Nút MUA NGAY
    const buyBtn = document.getElementById('btn-buy-now');
    if (buyBtn) {
        if (stock <= 0) {
            buyBtn.disabled = true;
            buyBtn.style.opacity = '0.55';
            buyBtn.style.cursor = 'not-allowed';
            const actionEl = buyBtn.querySelector('.action');
            if (actionEl) actionEl.textContent = 'HẾT HÀNG';
        } else {
            buyBtn.disabled = false;
            buyBtn.style.opacity = '1';
            buyBtn.style.cursor = 'pointer';
            buyBtn.onclick = () => {
                if (typeof addToCart === 'function') {
                    const added = addToCart({
                        id: product.id,
                        name: product.name,
                        image: product.images[0],
                        price: product.price
                    });
                    if (!added) return;
                }
                window.location.href = '../html/giohang.html';
            };
        }
    }

    // Gallery ảnh
    currentImages = product.images || [];
    const thumbImages = product.thumbs && product.thumbs.length === currentImages.length
        ? product.thumbs
        : currentImages;

    const thumbsContainer = document.getElementById('detail-thumbs');
    if (thumbsContainer) {
        thumbsContainer.innerHTML = thumbImages
            .map((src, idx) => `<img src="${src}" alt="${product.name} ${idx + 1}" onclick="change_img(${idx})">`)
            .join('');
    }

    const mainImg = document.getElementById('main-img');
    if (mainImg && currentImages.length) {
        mainImg.src = currentImages[0];
        mainImg.alt = product.name;
    }

    const btnsContainer = document.getElementById('gallery-btns');
    if (btnsContainer) {
        btnsContainer.style.display = currentImages.length > 1 ? 'flex' : 'none';
    }
    change_img(0);

    // Phần tính năng nổi bật (4 ô + ảnh giữa)
    const leftFeaturesEl = document.getElementById('features-left');
    if (leftFeaturesEl) {
        leftFeaturesEl.innerHTML = product.featuresLeft.map(f => `
            <div class="feature-item">
                <div class="feature-header">
                    <img src="${f.icon}" class="icon" alt="${f.title}">
                    <h4>${f.title}</h4>
                </div>
                <p>${f.desc}</p>
            </div>
        `).join('');
    }

    const rightFeaturesEl = document.getElementById('features-right');
    if (rightFeaturesEl) {
        rightFeaturesEl.innerHTML = product.featuresRight.map(f => `
            <div class="feature-item">
                <div class="feature-header">
                    <img src="${f.icon}" class="icon" alt="${f.title}">
                    <h4>${f.title}</h4>
                </div>
                <p>${f.desc}</p>
            </div>
        `).join('');
    }

    const featurePicEl = document.getElementById('feature-main-pic');
    if (featurePicEl) {
        featurePicEl.src = product.featureImage;
        featurePicEl.alt = product.name;
    }

    // Gallery chi tiết (nếu có)
    const galleryEl = document.getElementById('detail-gallery');
    if (galleryEl) {
        if (product.gallery && product.gallery.length > 0) {
            galleryEl.style.display = 'flex';
            galleryEl.innerHTML = product.gallery.map(g => `
                <div class="feature-inf">
                    <img src="${g.img}" alt="${product.name}">
                    <p>${g.caption}</p>
                </div>
            `).join('');
        } else {
            galleryEl.style.display = 'none';
            galleryEl.innerHTML = '';
        }
    }

    // Bảng thông số kỹ thuật
    const specsTitleEl = document.getElementById('specs-title');
    if (specsTitleEl) {
        specsTitleEl.textContent = `THÔNG SỐ SẢN PHẨM - ${product.name}`;
    }

    const specsTableEl = document.getElementById('specs-table');
    if (specsTableEl) {
        specsTableEl.innerHTML = product.specsColumns.map(col => `
            <div class="specs-column">
                <ul>
                    ${col.map(([label, val]) => `<li><span>${label}</span><span>${val}</span></li>`).join('')}
                </ul>
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProductDetail();

    const btnLeft = document.querySelector('.btn-left');
    const btnRight = document.querySelector('.btn-right');

    if (btnLeft) {
        btnLeft.addEventListener('click', () => {
            if (currentImages.length <= 1) return;
            const newIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
            change_img(newIndex);
        });
    }

    if (btnRight) {
        btnRight.addEventListener('click', () => {
            if (currentImages.length <= 1) return;
            const newIndex = (currentImageIndex + 1) % currentImages.length;
            change_img(newIndex);
        });
    }
});
