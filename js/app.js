
const courses = [
    {
        id: 1,
        category: 'Pemrograman',
        title: 'Web Development (HTML, CSS, JavaScript)',
        teacher: 'Budi Santoso',
        rating: '4.8',
        students: '12.4k',
        price: 199000,
        level: 'Pemula',
        duration: '12 jam',
        image: 'assets/images/images.jpg'
    },
    {
        id: 2,
        category: 'Desain',
        title: 'UI/UX Design untuk Pemula',
        teacher: 'Sari Dewi',
        rating: '4.7',
        students: '8.9k',
        price: 149000,
        level: 'Pemula',
        duration: '8 jam',
        image: 'assets/images/course-2.svg'
    },
    {
        id: 3,
        category: 'Bisnis',
        title: 'Digital Marketing Strategi & Praktik',
        teacher: 'Rizky Pratama',
        rating: '4.6',
        students: '6.7k',
        price: 179000,
        level: 'Menengah',
        duration: '10 jam',
        image: 'assets/images/course-3.svg'
    },
    {
        id: 4,
        category: 'Bahasa',
        title: 'Bahasa Inggris untuk Karir',
        teacher: 'Ana Lestari',
        rating: '4.8',
        students: '5.2k',
        price: 129000,
        level: 'Pemula',
        duration: '9 jam',
        image: 'assets/images/course-4.svg'
    },
    {
        id: 5,
        category: 'Fotografi',
        title: 'Fotografi Landscape untuk Pemula',
        teacher: 'Dedi Kurniawan',
        rating: '4.5',
        students: '4.1k',
        price: 99000,
        level: 'Pemula',
        duration: '6 jam',
        image: 'assets/images/course-5.svg'
    },
    {
        id: 6,
        category: 'Kesehatan',
        title: 'Mindset & Produktivitas Hidup Sehat',
        teacher: 'Rina Anggraini',
        rating: '4.7',
        students: '5.8k',
        price: 110000,
        level: 'Menengah',
        duration: '7 jam',
        image: 'assets/images/course-6.svg'
    }
];

const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');

function courseCard(c) {
    const assetPrefix = location.pathname.includes('/pages/') ? '../' : '';

    return `
        <article class="course-card">
            <img
                src="${assetPrefix}${c.image}"
                alt="Ilustrasi ${c.category}"
                onerror="this.src='${c.image}'"
            >

            <div class="course-body">
                <span class="tag">${c.category}</span>
                <h3>${c.title}</h3>

                <div class="instructor">
                    <span class="avatar">${c.teacher[0]}</span>
                    ${c.teacher}
                </div>

                <div class="course-meta">
                    <span class="rating">★ ${c.rating} (${c.students})</span>
                    <span>${c.students} siswa</span>
                </div>

                <div class="course-bottom">
                    <span>${rupiah(c.price)}</span>
                    <a
                        class="round-arrow"
                        href="${location.pathname.includes('/pages/') ? 'course-detail.html' : 'pages/course-detail.html'}?id=${c.id}"
                        aria-label="Lihat detail"
                    >→</a>
                </div>
            </div>
        </article>
    `;
}

function renderHome() {
    const el = document.querySelector('#popularCourses');

    if (el) {
        el.innerHTML = courses.slice(0, 4).map(c => courseCard(c)).join('');
    }
}

function renderCatalog() {
    const grid = document.querySelector('#catalogCourses');

    if (!grid) return;

    const search = (
        document.querySelector('#courseSearch')?.value || ''
    ).toLowerCase();

    const checked = [
        ...document.querySelectorAll('[name="category"]:checked')
    ].map(x => x.value);

    const price = document.querySelector('[name="price"]:checked')?.value || 'all';
    const level = document.querySelector('[name="level"]:checked')?.value || 'all';

    let list = courses.filter(c =>
        (!search || (c.title + ' ' + c.category + ' ' + c.teacher).toLowerCase().includes(search)) &&
        (!checked.length || checked.includes('all') || checked.includes(c.category)) &&
        (
            price === 'all' ||
            (price === 'free' ? c.price === 0 :
                price === 'paid' ? c.price > 0 :
                    c.price <= 150000)
        ) &&
        (level === 'all' || c.level === level)
    );

    const sort = document.querySelector('#sortCourses')?.value || 'popular';

    if (sort === 'cheap') {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === 'expensive') {
        list.sort((a, b) => b.price - a.price);
    }

    if (sort === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
    }

    grid.innerHTML = list.length
        ? list.map(c => courseCard(c)).join('')
        : '<div class="empty-state">Kursus tidak ditemukan. Coba ubah kata kunci atau filter.</div>';

    const count = document.querySelector('#resultCount');

    if (count) {
        count.textContent = `Menampilkan ${list.length} kursus`;
    }
}

function setupDetail() {
    const params = new URLSearchParams(location.search);
    const c = courses.find(x => x.id === Number(params.get('id'))) || courses[0];

    const img = document.querySelector('#detailImage');

    if (!img) return;

    img.src = '../' + c.image;

    document.querySelector('#detailTitle').textContent = c.title;
    document.querySelector('#detailCategory').textContent = c.category;
    document.querySelector('#detailTeacher').textContent = c.teacher;
    document.querySelector('#detailPrice').textContent = rupiah(c.price);
    document.querySelector('#detailRating').textContent = `★ ${c.rating} · ${c.students} siswa`;
    document.querySelector('#detailDuration').textContent = c.duration;
    document.querySelector('#detailLevel').textContent = c.level;

    document.querySelector('#enrollBtn').addEventListener('click', () => {
        if (!localStorage.getItem('edulearnUser')) {
            alert('Silakan masuk atau daftar terlebih dahulu untuk mengikuti kursus.');
            location.href = 'login.html';
        } else {
            alert('Pendaftaran berhasil! Kursus ditambahkan ke akun kamu.');
        }
    });
}

function setupTabs() {
    document.querySelectorAll('.tab').forEach(t =>
        t.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(x =>
                x.classList.remove('active')
            );

            document.querySelectorAll('.tab-panel').forEach(x => {
                x.hidden = true;
            });

            t.classList.add('active');
            document.querySelector('#' + t.dataset.target).hidden = false;
        })
    );
}

function setupAuth() {
    const form = document.querySelector('#authForm');

    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();

        const email = form.querySelector('[name=email]').value.trim();
        const pass = form.querySelector('[name=password]').value;
        const msg = document.querySelector('#formMessage');

        if (!email || !pass) {
            msg.textContent = 'Lengkapi semua kolom terlebih dahulu.';
            return;
        }

        if (pass.length < 6) {
            msg.textContent = 'Password minimal 6 karakter.';
            return;
        }

        if (form.dataset.mode === 'register') {
            const name = form.querySelector('[name=fullname]').value.trim();

            if (!name) {
                msg.textContent = 'Nama lengkap wajib diisi.';
                return;
            }

            localStorage.setItem(
                'edulearnUser',
                JSON.stringify({ name, email })
            );

            msg.textContent = 'Akun berhasil dibuat. Kamu sekarang sudah masuk!';
        } else {
            localStorage.setItem(
                'edulearnUser',
                JSON.stringify({
                    name: email.split('@')[0],
                    email
                })
            );

            msg.textContent = 'Berhasil masuk! Selamat belajar.';
        }

        setTimeout(() => location.href = '../index.html', 1000);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderHome();
    renderCatalog();
    setupDetail();
    setupTabs();
    setupAuth();

    const menu = document.querySelector('.menu-toggle');

    menu?.addEventListener('click', () =>
        document.querySelector('.nav-links').classList.toggle('open')
    );

    document.querySelector('#courseSearch')?.addEventListener('input', renderCatalog);
    document.querySelector('#sortCourses')?.addEventListener('change', renderCatalog);

    document.querySelectorAll('[name="category"],[name="price"],[name="level"]')
        .forEach(x =>
            x.addEventListener('change', e => {
                if (e.target.value === 'all' && e.target.checked) {
                    document.querySelectorAll(`[name="${e.target.name}"]`)
                        .forEach(y => {
                            if (y !== e.target) y.checked = false;
                        });
                } else if (e.target.checked) {
                    const all = document.querySelector(
                        `[name="${e.target.name}"][value="all"]`
                    );

                    if (all) all.checked = false;
                }

                renderCatalog();
            })
        );

    document.querySelectorAll('[data-search-link]').forEach(a =>
        a.addEventListener('click', e => {
            e.preventDefault();

            location.href = a.href + '?q=' + encodeURIComponent(
                document.querySelector('#headerSearch')?.value || ''
            );
        })
    );

    const headerSearch = document.querySelector('#headerSearch');

    headerSearch?.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            location.href = (
                location.pathname.includes('/pages/')
                    ? 'courses.html'
                    : 'pages/courses.html'
            ) + '?q=' + encodeURIComponent(headerSearch.value);
        }
    });

    const qs = new URLSearchParams(location.search);

    if (qs.get('q') && document.querySelector('#courseSearch')) {
        document.querySelector('#courseSearch').value = qs.get('q');
        renderCatalog();
    }

    if (qs.get('category') && document.querySelector('#catalogCourses')) {
        const cat = document.querySelector(
            `[name="category"][value="${qs.get('category')}"]`
        );

        if (cat) {
            cat.checked = true;
            document.querySelector('[name="category"][value="all"]').checked = false;
            renderCatalog();
        }
    }

    document.querySelector('.nav-search button')?.addEventListener('click', () => {
        const v = document.querySelector('#headerSearch')?.value || '';

        location.href = (
            location.pathname.includes('/pages/')
                ? 'courses.html'
                : 'pages/courses.html'
        ) + '?q=' + encodeURIComponent(v);
    });

    document.querySelectorAll('.pagination button').forEach((b, i) =>
        b.addEventListener('click', () => {
            document.querySelectorAll('.pagination button').forEach(x =>
                x.classList.remove('active')
            );

            b.classList.add('active');

            if (
                i === 0 ||
                i === document.querySelectorAll('.pagination button').length - 1
            ) {
                const nums = [
                    ...document.querySelectorAll('.pagination button')
                ].filter(x => /^\d+$/.test(x.textContent));

                const current = nums.findIndex(x =>
                    x.classList.contains('active')
                );

                const next = Math.max(
                    0,
                    Math.min(
                        nums.length - 1,
                        current + (i === 0 ? -1 : 1)
                    )
                );

                nums.forEach(x => x.classList.remove('active'));
                nums[next]?.classList.add('active');
            }

            document.querySelector('#catalogCourses')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        })
    );

    document.querySelector('a[href="#"]')?.addEventListener('click', e => {
        e.preventDefault();
        alert('Fitur ini akan tersedia setelah layanan bantuan EduLearn terhubung.');
    });

    document.querySelector('#favoriteBtn')?.addEventListener('click', e => {
        const b = e.currentTarget;

        b.classList.toggle('saved');
        b.textContent = b.classList.contains('saved')
            ? '♥ Tersimpan'
            : '♡ Simpan ke Favorit';
    });

    document.querySelector('#logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('edulearnUser');
        alert('Kamu telah keluar.');
        location.href = '../index.html';
    });
});
