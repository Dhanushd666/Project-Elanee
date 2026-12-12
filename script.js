
// =========================================
// ELANE — WEBSITE CONFIGURATION
// =========================================

const CONFIG = {
    email: 'elanee@gmail.com',
    instagram: 'elanee',
    whatsapp: '8778970040'
};


// =========================================
// EMAIL AND INSTAGRAM
// =========================================

for (const id of ['email', 'instagram']) {

    const value = CONFIG[id];
    const a = document.getElementById(id);

    if (!value) continue;

    a.href = id === 'email'
        ? 'mailto:' + value
        : value;

    a.textContent = id === 'email'
        ? value
        : 'Follow us on Instagram ↗';

    a.removeAttribute('aria-disabled');

    if (id === 'instagram') {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    }
}


// =========================================
// RESPONSIVE MOBILE NAVIGATION
// =========================================

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

function closeMenu() {

    nav.classList.remove('open');

    menu.setAttribute('aria-expanded', 'false');

    menu.textContent = '☰';
}

menu.addEventListener('click', () => {

    const open = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));

    menu.textContent = open ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
});

document.addEventListener('click', e => {

    if (
        !nav.contains(e.target) &&
        !menu.contains(e.target)
    ) {
        closeMenu();
    }
});

document.addEventListener('keydown', e => {

    if (e.key === 'Escape') {
        closeMenu();
    }
});

window.addEventListener('resize', () => {

    if (window.innerWidth > 900) {
        closeMenu();
    }
});


// =========================================
// MOTION PREFERENCES
// =========================================

const motion = matchMedia(
    '(prefers-reduced-motion: reduce)'
);


// =========================================
// INTERACTIVE 3D IMAGE TILT
// =========================================

if (
    !motion.matches &&
    matchMedia('(pointer:fine)').matches
) {

    document.querySelectorAll('.tilt').forEach(el => {

        el.addEventListener('pointermove', e => {

            const r = el.getBoundingClientRect();

            const x =
                (e.clientX - r.left - r.width / 2)
                / r.width;

            const y =
                (e.clientY - r.top - r.height / 2)
                / r.height;

            el.style.transform = `
                perspective(1000px)
                rotateX(${-y * 12}deg)
                rotateY(${x * 12}deg)
            `;
        });

        el.addEventListener('pointerleave', () => {

            el.style.transform = '';

        });

    });

}


// =========================================
// PRODUCT IMAGE GALLERY
// =========================================

const dialog = document.querySelector('#gallery');

document.querySelectorAll('[data-photo]').forEach(b => {

    b.addEventListener('click', () => {

        document.querySelector('#gallery-title')
            .textContent = b.dataset.title;

        const image = document.querySelector(
            `img[data-asset="${b.dataset.photo}"]`
        );

        document.querySelector('#gallery-image').src =
            image?.src ||
            'assets/' + b.dataset.photo + '.jpg';

        dialog.showModal();

    });

});

dialog.querySelector('.close')
    .addEventListener('click', () => {

        dialog.close();

    });

dialog.addEventListener('click', e => {

    if (e.target === dialog) {

        dialog.close();

    }

});


// =========================================
// INTERACTIVE 360-DEGREE 3D CUP
// =========================================

const cup = document.querySelector('#cup');
const model = document.querySelector('#model');


// PREMIUM PRODUCT LABEL TEXTURE

const texture = `

<svg xmlns="http://www.w3.org/2000/svg"
     width="660"
     height="230">

    <rect
        width="660"
        height="230"
        fill="#f7efdd"
    />

    <path
        d="M0 174 Q80 143 165 174
        T330 174 T495 174 T660 174
        V230 H0Z"
        fill="#b9c49b"
    />

    <path
        d="M0 224H660"
        stroke="#b49550"
        stroke-width="5"
    />

    <g fill="#34492a"
       font-family="Georgia"
       text-anchor="middle">

        <text x="330" y="76" font-size="38">
            Elane
        </text>

        <text x="330" y="111" font-size="23">
            Elaneer Payasam
        </text>

        <text x="330" y="132" font-size="12">
            Tender Coconut Dessert
        </text>

        <text x="330" y="205" font-size="14">
            200 ml
        </text>

        <text x="100" y="105" font-size="15">
            Tradition, served
        </text>

        <text x="100" y="125" font-size="15">
            tenderly.
        </text>

        <text x="560" y="110" font-size="15">
            Best enjoyed chilled
        </text>

    </g>

    <path
        d="M300 85 Q330 78 360 85"
        stroke="#b49550"
        fill="none"
        stroke-width="2"
    />

</svg>

`;


// GENERATE 64 CUP SURFACES

for (let i = 0; i < 64; i++) {

    const f = document.createElement('div');

    f.className = 'facet';

    f.style.transform = `
        translateX(-50%)
        rotateY(${i * 360 / 64}deg)
        translateZ(105px)
        rotateX(-4deg)
    `;

    f.style.backgroundImage =
        `url("data:image/svg+xml,${encodeURIComponent(texture)}")`;

    f.style.backgroundPosition =
        `${-((i + 32) % 64) * 660 / 64}px 0`;

    f.style.filter =
        `brightness(${0.94 + 0.06 *
        Math.cos(i * 2 * Math.PI / 64)})`;

    cup.append(f);

}


// CREATE LID AND BASE

for (const cls of ['lid', 'base']) {

    const d = document.createElement('div');

    d.className = cls;

    if (cls === 'lid') {
        d.textContent = 'Elane';
    }

    cup.append(d);
}


// =========================================
// AUTOMATIC PRODUCT ROTATION
// =========================================

let angle = 0;
let angleX = -12;

let drag = false;

let lastX = 0;
let lastY = 0;

let previous = 0;

let resumeAt = performance.now();

let visible = true;


// PAUSE FOR SEVEN SECONDS

function pause() {

    resumeAt = performance.now() + 2500;

}


// DRAG TO ROTATE IN ALL DIRECTIONS

model.addEventListener('pointerdown', e => {
    
    e.preventDefault();

    drag = true;

    lastX = e.clientX;
    lastY = e.clientY;

    pause();

    model.setPointerCapture(e.pointerId);

});

model.addEventListener('pointermove', e => {

    if (drag) {

        const deltaX = e.clientX - lastX;
        const deltaY = e.clientY - lastY;

        angle += deltaX * 0.65;
        angleX -= deltaY * 0.65;

        lastX = e.clientX;
        lastY = e.clientY;

        pause();

    }

});

[
    'pointerup',
    'pointercancel',
    'lostpointercapture'

].forEach(event => {

    model.addEventListener(event, () => {

        if (drag) {

            drag = false;

            pause();

        }

    });

});


// KEYBOARD ROTATION

model.addEventListener('keydown', e => {

    if (
        ['ArrowLeft', 'ArrowRight'].includes(e.key)
    ) {

        e.preventDefault();

        angle += e.key === 'ArrowLeft'
            ? -15
            : 15;

        pause();

    }

});


// PERFORMANCE OPTIMIZATION

if ('IntersectionObserver' in window) {

    new IntersectionObserver(entries => {

        visible = entries[0].isIntersecting;

    }).observe(model);

}


// AUTOMATIC 3D ANIMATION LOOP

function frame(t) {

    const dt = previous
        ? Math.min(t - previous, 40)
        : 0;

    if (
        visible &&
        !motion.matches &&
        !drag &&
        t >= resumeAt
    ) {

        angle += dt * 0.018;

        // Smoothly return to the original viewing angle
        const difference =
            ((-12 - angleX + 180) % 360 + 360)
            % 360 - 180;

        angleX += difference *
            (1 - Math.exp(-dt / 300));

    }

    previous = t;

    cup.style.transform = `
        rotateX(${angleX % 360}deg)
        rotateY(${angle % 360}deg)
    `;

    requestAnimationFrame(frame);

}

requestAnimationFrame(frame);


// =========================================
// FLOATING WHATSAPP WIDGET
// =========================================

const panel = document.querySelector('#wa-panel');

const toggle = document.querySelector('#wa-toggle');

function showWA(open) {

    panel.hidden = !open;

    toggle.setAttribute(
        'aria-expanded',
        String(open)
    );

}

toggle.addEventListener('click', () => {

    showWA(panel.hidden);

});

document.querySelector('#wa-close')
    .addEventListener('click', () => {

        showWA(false);

    });

document.addEventListener('keydown', e => {

    if (e.key === 'Escape') {

        showWA(false);

    }

});

document.addEventListener('click', e => {

    if (!e.target.closest('.wa-widget')) {

        showWA(false);

    }

});


// ACTIVATE WHATSAPP WHEN NUMBER IS PROVIDED

if (/^\d{8,15}$/.test(CONFIG.whatsapp)) {

    const a = document.querySelector('#wa-link');

    const message =
        'Hi Elane! I would like to know more about your products.';

    a.href =
        'https://wa.me/' +
        CONFIG.whatsapp +
        '?text=' +
        encodeURIComponent(message);

    a.target = '_blank';

    a.rel = 'noopener noreferrer';

    a.hidden = false;

    document.querySelector('#wa-status').textContent =
        'Have a question or partnership enquiry? We would love to hear from you.';

}
