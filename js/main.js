const header = document.querySelector('.header');
const menu = document.querySelector('.menu');
const menuBtn = document.querySelector('.menu__button');

window.addEventListener("scroll", function () {
    const scrollPos = window.scrollY;
    if (scrollPos > 80) {
        header.classList.add("header__scrolled");
    } else {
        header.classList.remove("header__scrolled");
    }
});

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('menu--open');
    document.body.classList.toggle('menu-is-open');
});

const anchors = document.querySelectorAll('a[href^="#"');

anchors.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const navHeight = header ? header.offsetHeight : 0;
            const targetPosition = targetElement.offsetTop - navHeight;

            const start = window.pageYOffset;
            const distance = targetPosition - start;
            const duration = 800;
            const startTime = performance.now();

            function scroll() {
                const now = performance.now();
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                window.scrollTo(0, start + distance * progress);

                if (progress < 1) {
                    requestAnimationFrame(scroll);
                }
            }
            requestAnimationFrame(scroll);

            menu.classList.remove('menu--open');
            document.body.classList.remove('menu-is-open');
        }
    });
});