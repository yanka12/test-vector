const cLeft       = document.getElementById('c-left');   // C foncé (ligne du haut)
const cRight      = document.getElementById('c-right');  // C clair (ligne du bas)
const textTop     = document.getElementById('text-top');
const textBottom  = document.getElementById('text-bottom');
const rowTop      = document.getElementById('row-top');
const rowBottom   = document.getElementById('row-bottom');
const loader      = document.getElementById('loader');
const mainContent = document.getElementById('main-content');

const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

// ── États initiaux ──
gsap.set([cLeft, cRight], { opacity: 0, y: 10 });
gsap.set([textTop, textBottom], { opacity: 0, x: -20 });

tl
    // 1. Les deux C apparaissent
    .to(cLeft,  { opacity: 1, y: 0, duration: 0.6 })
    .to(cRight, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')

    // 2. Le texte se révèle par glissement
    .to(textTop, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: 'power2.out'
    }, '-=0.2')
    .to(textBottom, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: 'power2.out'
    }, '-=0.5')

    // 3. Pause — logo complet visible
    .to({}, { duration: 1.2 })

    // 4. Le texte disparaît vers la droite
    .to([textTop, textBottom], {
        opacity: 0,
        x: 30,
        duration: 0.45,
        ease: 'power2.inOut'
    })

    // 5. Les deux lignes se rapprochent verticalement vers le centre
    .to(rowTop,    { y: 45,  duration: 0.55, ease: 'power2.inOut' })
    .to(rowBottom, { y: -45, duration: 0.55, ease: 'power2.inOut' }, '<')

    // 6. Les C se CROISENT :
    //    cLeft  (foncé) part à DROITE   → finit à droite
    //    cRight (clair) part à GAUCHE   → finit à gauche
    //    Le clair passe PAR-DESSUS le foncé (zIndex)
    .to(cLeft, {
        x: 0,           // C foncé → droite
        zIndex: 1,
        duration: 0.6,
        ease: 'power3.inOut'
    }, '-=0.1')
    .to(cRight, {
        x: 50,          // C clair → gauche (par-dessus)
        zIndex: 0,
        duration: 0.6,
        ease: 'power3.inOut'
    }, '<')

    // 7. Pause sur le logo final
    .to({}, { duration: 0.9 })

    // 8. Zoom léger + fondu
    .to([cLeft, cRight], {
        scale: 1.08,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.inOut'
    })
    .to(loader, {
        opacity: 0,
        duration: 0.45,
        onComplete: () => {
            loader.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }, '-=0.2')

    // 9. Apparition du contenu
    .to(mainContent, {
        opacity: 1,
        visibility: 'visible',
        duration: 0.7,
        ease: 'power2.out'
    });