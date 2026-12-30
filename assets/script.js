// Membuka atau menutup navigasi pada layar HP.
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('#nav-menu');

if (menuToggle && navMenu) {
    function tutupMenu() {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Buka menu');
    }

    menuToggle.addEventListener('click', function () {
        const sedangTerbuka = navMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(sedangTerbuka));
        menuToggle.setAttribute('aria-label', sedangTerbuka ? 'Tutup menu' : 'Buka menu');
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', tutupMenu);
    });

    // Pengguna keyboard dapat menutup menu dengan tombol Escape.
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navMenu.classList.contains('open')) {
            tutupMenu();
            menuToggle.focus();
        }
    });

    // Saat berpindah dari HP ke desktop, kembalikan menu ke keadaan awal.
    window.addEventListener('resize', function () {
        if (window.innerWidth > 760) tutupMenu();
    });

    // Tanpa JavaScript, menu tetap terlihat dan dapat digunakan.
    document.documentElement.classList.add('js');
}
