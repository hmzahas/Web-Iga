// Data
        const menuItems = [
            // Indonesian
            { id: 1, name: 'Sop Iga', description: 'Sop iga sapi dengan kuah segar dan nasi', price: 'Rp 52.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', favorite: true },
            { id: 3, name: 'Sop Buntut/Goreng', description: 'Sop buntut sapi goreng dengan nasi', price: 'Rp 57.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', favorite: true },
            { id: 2, name: 'Nasi Goreng Iga', description: 'Nasi goreng dengan iga sapi empuk', price: 'Rp 32.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', favorite: false },
            { id: 4, name: 'Nasi Goreng Teri', description: 'Nasi goreng dengan ikan teri gurih', price: 'Rp 27.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80', favorite: false },
            { id: 5, name: 'Nasi Goreng Gulung', description: 'Nasi goreng gulung spesial', price: 'Rp 27.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', favorite: false },
            { id: 6, name: 'Nasi Goreng Iga/Lidah', description: 'Nasi goreng dengan iga atau lidah sapi', price: 'Rp 27.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&q=80', favorite: false },
            { id: 7, name: 'Nasi Campur Ayam', description: 'Nasi campur dengan lauk ayam pilihan', price: 'Rp 32.000', category: 'indonesian', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', favorite: false },
            // Rice Bowl
            { id: 8, name: 'Ricebowl Iga', description: 'Rice bowl dengan iga sapi lezat', price: 'Rp 39.000', category: 'ricebowl', image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80', favorite: true },
            { id: 9, name: 'Ricebowl Sirloin', description: 'Rice bowl dengan daging sirloin pilihan', price: 'Rp 39.000', category: 'ricebowl', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80', favorite: false },
            { id: 10, name: 'Ricebowl Lidah', description: 'Rice bowl dengan lidah sapi empuk', price: 'Rp 39.000', category: 'ricebowl', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80', favorite: false },
            { id: 11, name: 'Ricebowl Ayam', description: 'Rice bowl dengan ayam berbumbu spesial', price: 'Rp 33.000', category: 'ricebowl', image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80', favorite: false },
            // European
            { id: 12, name: 'Fish & Chips', description: 'Ikan goreng renyah dengan kentang goreng', price: 'Rp 40.000', category: 'european', image: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=400&q=80', favorite: false },
            { id: 13, name: 'Spaghetti Tuna', description: 'Spaghetti dengan saus tuna spesial', price: 'Rp 30.000', category: 'european', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80', favorite: false },
            { id: 14, name: 'Spaghetti Bolognese', description: 'Spaghetti dengan saus daging bolognese', price: 'Rp 30.000', category: 'european', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80', favorite: false },
            // Cemilan
            { id: 15, name: 'Kentang Goreng', description: 'Kentang goreng renyah dan gurih', price: 'Rp 20.000', category: 'cemilan', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', favorite: false },
            { id: 16, name: 'Kentang dan Sosis', description: 'Kentang goreng dengan sosis pilihan', price: 'Rp 24.000', category: 'cemilan', image: 'https://images.unsplash.com/photo-1619881590738-a111d176d906?w=400&q=80', favorite: false },
            { id: 17, name: 'Pisang Goreng', description: 'Pisang goreng crispy manis', price: 'Rp 20.000', category: 'cemilan', image: 'https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?w=400&q=80', favorite: false },
            { id: 18, name: 'Singkong Goreng', description: 'Singkong goreng gurih dan renyah', price: 'Rp 15.000', category: 'cemilan', image: 'https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=400&q=80', favorite: false },
            { id: 19, name: 'Chicken Wings', description: 'Sayap ayam goreng bumbu spesial', price: 'Rp 25.000', category: 'cemilan', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80', favorite: false },
            { id: 20, name: 'Roti Bakar', description: 'Roti bakar dengan berbagai topping', price: 'Rp 15.000', category: 'cemilan', image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80', favorite: false },
            // Family Pack
            { id: 21, name: 'Ribs BBQ 1kg', description: 'Iga BBQ 1 kilogram untuk keluarga', price: 'Rp 205.000', category: 'family-pack', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', favorite: true },
            { id: 22, name: 'Ayam Rosemary (Utuh)', description: 'Ayam rosemary panggang utuh', price: 'Rp 145.000', category: 'family-pack', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&q=80', favorite: false },
            { id: 23, name: 'Ayam Rosemary (1/2)', description: 'Ayam rosemary panggang setengah porsi', price: 'Rp 75.000', category: 'family-pack', image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80', favorite: false },
            { id: 24, name: 'Hampers', description: 'Tambahan biaya hampers', price: '+Rp 15.000', category: 'family-pack', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80', favorite: false },
            { id: 25, name: 'Box', description: 'Tambahan biaya box kemasan', price: '+Rp 6.000', category: 'family-pack', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', favorite: false },
            // Beverage
            { id: 26, name: 'Kopi', description: 'Kopi pilihan kami yang nikmat', price: 'Lihat menu', category: 'beverage', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80', favorite: false },
            { id: 27, name: 'Teh', description: 'Teh segar panas atau dingin', price: 'Lihat menu', category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80', favorite: false },
            { id: 28, name: 'Vietnam Drip Coffee', description: 'Kopi Vietnam tetes yang harum dan lembut', price: 'Lihat menu', category: 'beverage', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80', favorite: false },
            // Side Dish
            { id: 29, name: 'Kentang Goreng', description: 'Kentang goreng sebagai pendamping', price: 'Lihat menu', category: 'sidedish', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', favorite: false },
            { id: 30, name: 'Mashed Potato', description: 'Kentang tumbuk lembut dan creamy', price: 'Lihat menu', category: 'sidedish', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80', favorite: false },
            { id: 31, name: 'Nasi', description: 'Nasi putih hangat', price: 'Lihat menu', category: 'sidedish', image: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9b1b5?w=400&q=80', favorite: false },
            // Additional
            { id: 32, name: 'Kerupuk', description: 'Kerupuk renyah sebagai pelengkap', price: 'Rp 1.500 / Rp 5.000', category: 'additional', image: 'https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=400&q=80', favorite: false },
            { id: 33, name: 'Telur', description: 'Tambahan telur untuk menu Anda', price: 'Rp 5.000', category: 'additional', image: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&q=80', favorite: false },
            { id: 34, name: 'Nasi Tambah', description: 'Tambahan nasi putih', price: 'Rp 6.000', category: 'additional', image: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9b1b5?w=400&q=80', favorite: false },
        ];

        const reviews = [
            { name: 'Rina W.', rating: 5, text: 'Sop iganya enak banget, kuahnya segar dan dagingnya banyak! Pasti balik lagi.', date: '2 minggu lalu' },
            { name: 'Budi S.', rating: 5, text: 'Tempat tersembunyi yang luar biasa! Ribs BBQ-nya super empuk dan lezat. Sangat worth it.', date: '1 bulan lalu' },
            { name: 'Dewi A.', rating: 4, text: 'Tempat nyaman buat nongkrong dengan live music. Makanannya juga enak!', date: '3 minggu lalu' },
            { name: 'Andi P.', rating: 5, text: 'Ricebowl Iga-nya mantap! Cocok banget buat makan siang bareng teman.', date: '1 minggu lalu' },
            { name: 'Maya L.', rating: 5, text: 'Tempat yang ramah keluarga dengan makanan enak. Anak-anak suka banget!', date: '2 bulan lalu' },
            { name: 'Fajar R.', rating: 4, text: 'Harga terjangkau untuk kualitas BBQ yang bagus. Rekomen banget ke teman-teman.', date: '3 hari lalu' }
        ];

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            renderMenu('all');
            renderReviews();
            initScrollReveal();
            initMobileMenu();
            initCategoryFilter();
            initReservationForm();
        });

        // Render Menu
        function renderMenu(category) {
            const grid = document.getElementById('menuGrid');
            const showAllBtn = document.getElementById('showAllBtn');
            let filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);

            const isAll = category === 'all';
            const displayed = isAll ? shuffleArray([...filtered]).slice(0, 6) : filtered;

            grid.innerHTML = displayed.map((item, index) => `
                <div class="menu-card reveal reveal-delay-${Math.min(index + 1, 5)}" data-category="${item.category}">
                    <div class="relative h-48 overflow-hidden">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                        ${item.favorite ? '<div class="absolute top-4 right-4 bg-[var(--accent)] px-3 py-1 rounded-full text-xs font-semibold">Favorit</div>' : ''}
                    </div>
                    <div class="p-5">
                        <h3 class="font-bold text-lg mb-2">${item.name}</h3>
                        <p class="text-sm text-[var(--fg-muted)] mb-3">${item.description}</p>
                        <div class="flex items-center justify-between">
                            <span class="price-tag">${item.price}</span>
                            <button class="w-10 h-10 rounded-full bg-[var(--accent)] bg-opacity-20 flex items-center justify-center hover:bg-opacity-40 transition-colors" aria-label="Tambah ke pesanan">
                                <svg class="w-5 h-5 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            if (showAllBtn) showAllBtn.style.display = isAll ? 'flex' : 'none';
            initScrollReveal();
        }

        function shuffleArray(arr) {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
            return arr;
        }

        function showAllMenu() {
            const grid = document.getElementById('menuGrid');
            const showAllBtn = document.getElementById('showAllBtn');

            grid.innerHTML = menuItems.map((item, index) => `
                <div class="menu-card reveal reveal-delay-${Math.min(index + 1, 5)}" data-category="${item.category}">
                    <div class="relative h-48 overflow-hidden">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                        ${item.favorite ? '<div class="absolute top-4 right-4 bg-[var(--accent)] px-3 py-1 rounded-full text-xs font-semibold">Favorit</div>' : ''}
                    </div>
                    <div class="p-5">
                        <h3 class="font-bold text-lg mb-2">${item.name}</h3>
                        <p class="text-sm text-[var(--fg-muted)] mb-3">${item.description}</p>
                        <div class="flex items-center justify-between">
                            <span class="price-tag">${item.price}</span>
                            <button class="w-10 h-10 rounded-full bg-[var(--accent)] bg-opacity-20 flex items-center justify-center hover:bg-opacity-40 transition-colors" aria-label="Tambah ke pesanan">
                                <svg class="w-5 h-5 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            if (showAllBtn) showAllBtn.style.display = 'none';
            initScrollReveal();
        }

        // Render Reviews
        function renderReviews() {
            const grid = document.getElementById('reviewsGrid');
            
            grid.innerHTML = reviews.map((review, index) => `
                <div class="review-card reveal reveal-delay-${Math.min(index + 1, 5)}">
                    <div class="flex items-center gap-1 mb-3">
                        ${Array(5).fill(0).map((_, i) => `
                            <svg class="w-4 h-4 ${i < review.rating ? 'star' : 'text-[var(--border)]'}" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                        `).join('')}
                    </div>
                    <p class="text-[var(--fg-muted)] mb-4">"${review.text}"</p>
                    <div class="flex items-center justify-between">
                        <span class="font-semibold">${review.name}</span>
                        <span class="text-xs text-[var(--fg-muted)]">${review.date}</span>
                    </div>
                </div>
            `).join('');
        }

        // Scroll Reveal
        function initScrollReveal() {
            const reveals = document.querySelectorAll('.reveal');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            reveals.forEach(reveal => observer.observe(reveal));
        }

        // Mobile Menu
        function initMobileMenu() {
            const menuBtn = document.getElementById('menuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            const menuBackdrop = document.getElementById('menuBackdrop');
            const line1 = document.getElementById('menuLine1');
            const line2 = document.getElementById('menuLine2');
            const line3 = document.getElementById('menuLine3');
            
            let isOpen = false;
            
            function toggleMenu() {
                isOpen = !isOpen;
                mobileMenu.classList.toggle('open', isOpen);
                menuBackdrop.classList.toggle('open', isOpen);
                
                if (isOpen) {
                    line1.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    line2.style.opacity = '0';
                    line3.style.transform = 'rotate(-45deg) translate(5px, -5px)';
                } else {
                    line1.style.transform = '';
                    line2.style.opacity = '1';
                    line3.style.transform = '';
                }
            }
            
            menuBtn.addEventListener('click', toggleMenu);
            menuBackdrop.addEventListener('click', toggleMenu);
            
            // Close on link click
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    if (isOpen) toggleMenu();
                });
            });
        }

        // Category Filter
        function initCategoryFilter() {
            const pills = document.querySelectorAll('.category-pill');
            
            pills.forEach(pill => {
                pill.addEventListener('click', () => {
                    pills.forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    renderMenu(pill.dataset.category);
                });
            });
        }

        // Reservation Form
        function initReservationForm() {
            const form = document.getElementById('reservationForm');
            
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Simple success feedback
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                
                btn.textContent = 'Reservasi Dikonfirmasi!';
                btn.style.background = 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    form.reset();
                }, 3000);
            });
        }

        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navbar background on scroll
        const nav = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.background = 'rgba(10, 9, 8, 0.95)';
                nav.style.backdropFilter = 'blur(10px)';
            } else {
                nav.style.background = '';
                nav.style.backdropFilter = '';
            }
        });