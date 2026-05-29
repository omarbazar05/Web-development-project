
$(document).ready(function () {

    /* ── 0. Bootstrap validation ──────────────────────────── */
    (function () {
        'use strict';
        const forms = document.querySelectorAll('.needs-validation');
        Array.from(forms).forEach(form => {
            form.addEventListener('submit', event => {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });
    })();


    /* ═══════════════════════════════════════════════════════
       1. NAVBAR — change bg on scroll
    ═══════════════════════════════════════════════════════ */
    $(window).on('scroll.navbar', function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').removeClass('bg-primary').addClass('bg-dark');
        } else {
            $('.navbar').removeClass('bg-dark').addClass('bg-primary');
        }
    });


    /* ═══════════════════════════════════════════════════════
       2. HERO — animate title + badge via jQuery
    ═══════════════════════════════════════════════════════ */
    const heroH1 = $('#home h1');
    heroH1
        .hide()
        .text('Math & Science Club')
        .fadeIn(1200);                          // hero title fade-in

    heroH1.append(
        ' <span class="badge bg-warning text-dark fs-6 align-middle ms-2 shadow-sm">New</span>'
    );

    $('#home p.lead')
        .hide()
        .text('Where curiosity meets excellence.')
        .delay(600)
        .fadeIn(1200);


    /* ═══════════════════════════════════════════════════════
       3. TYPING ANIMATION for hero title
    ═══════════════════════════════════════════════════════ */
    const fullText = 'Math & Science Club ✦';
    let charIndex = 0;
    heroH1.text('');                            // reset for typing effect
    heroH1.append(
        ' <span class="badge bg-warning text-dark fs-6 align-middle ms-2 shadow-sm">New</span>'
    );
    const $textNode = $('<span id="typed-title"></span>').prependTo(heroH1);

    function typeChar() {
        if (charIndex <= fullText.length) {
            $textNode.text(fullText.slice(0, charIndex));
            charIndex++;
            setTimeout(typeChar, 70);
        }
    }
    typeChar();


    /* ═══════════════════════════════════════════════════════
       4. SCROLL PROGRESS BAR (top of page)
    ═══════════════════════════════════════════════════════ */
    $('body').prepend('<div id="scroll-progress"></div>');
    $('#scroll-progress').css({
        position: 'fixed', top: 0, left: 0,
        height: '4px', width: '0%',
        background: 'linear-gradient(90deg,#0d6efd,#6f42c1)',
        zIndex: 9999, transition: 'width .1s linear'
    });

    $(window).on('scroll.progress', function () {
        const scrollTop  = $(this).scrollTop();
        const docHeight  = $(document).height() - $(this).height();
        const pct        = (scrollTop / docHeight) * 100;
        $('#scroll-progress').css('width', pct + '%');
    });


    /* ═══════════════════════════════════════════════════════
       5. BACK-TO-TOP BUTTON
    ═══════════════════════════════════════════════════════ */
    $('body').append(
        '<button id="backToTop" title="Back to top">' +
        '<i class="bi bi-arrow-up-circle-fill fs-4"></i></button>'
    );
    $('#backToTop').css({
        position: 'fixed', bottom: '2rem', right: '2rem',
        display: 'none', zIndex: 1050,
        border: 'none', background: 'transparent', cursor: 'pointer',
        color: '#0d6efd', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.3))'
    });

    $(window).on('scroll.backToTop', function () {
        if ($(this).scrollTop() > 300) {
            $('#backToTop').fadeIn(400);
        } else {
            $('#backToTop').fadeOut(400);
        }
    });

    $('#backToTop').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 600);
    });


    /* ═══════════════════════════════════════════════════════
       6. SLIDING ANNOUNCEMENT BANNER
    ═══════════════════════════════════════════════════════ */
    const $banner = $(
        '<div id="announcement-banner" class="text-white text-center py-2 fw-semibold">' +
        '📢 &nbsp; Applications for 2025–2026 are now open! ' +
        '<a href="joinUs.html" class="text-warning ms-2">Join Us →</a>' +
        '<button id="close-banner" class="btn-close btn-close-white btn-sm ms-3 align-middle"></button>' +
        '</div>'
    ).css({
        background: 'linear-gradient(90deg,#0d6efd,#6f42c1)',
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 2000, display: 'none', fontSize: '.9rem'
    });
    $('body').prepend($banner);
    $banner.slideDown(600);

    $(document).on('click', '#close-banner', function () {
        $banner.slideUp(400);
    });


    /* ═══════════════════════════════════════════════════════
       7. CHANGE ALL SECTION TITLES with one selector
    ═══════════════════════════════════════════════════════ */
    $('section h2.fw-bold').css({ color: '#0d6efd', letterSpacing: '.5px' });


    /* ═══════════════════════════════════════════════════════
       8. "New" BADGE on FIRST competition card only
    ═══════════════════════════════════════════════════════ */
    $('#competitions .card-title').last()
        .append(' <span class="badge bg-danger ms-2">New</span>');


    /* ═══════════════════════════════════════════════════════
       9. HOVER ANIMATION + BOUNCE on cards
    ═══════════════════════════════════════════════════════ */
    $('<style>')
        .text(`
            .card {
                transition: transform .25s ease, box-shadow .25s ease;
                cursor: pointer;
            }
            .card:hover {
                transform: translateY(-6px) scale(1.02);
                box-shadow: 0 12px 28px rgba(0,0,0,.18) !important;
            }
            @keyframes bounce {
                0%,100% { transform: translateY(-6px) scale(1.02); }
                50%      { transform: translateY(-12px) scale(1.03); }
            }
            .card.bouncing { animation: bounce .45s ease; }
            .card-highlight {
                outline: 3px solid #0d6efd;
                outline-offset: 3px;
            }
            /* fade-in for viewport sections */
            section { opacity: 0; transform: translateY(30px);
                      transition: opacity .7s ease, transform .7s ease; }
            section.visible { opacity: 1; transform: translateY(0); }
            /* tooltip for social icons */
            .social-tooltip { position: relative; }
            .social-tooltip::after {
                content: attr(data-tip);
                position: absolute; bottom: 130%; left: 50%;
                transform: translateX(-50%);
                background: #333; color: #fff;
                padding: 2px 8px; border-radius: 4px;
                font-size: .75rem; white-space: nowrap;
                opacity: 0; pointer-events: none;
                transition: opacity .2s;
            }
            .social-tooltip:hover::after { opacity: 1; }
        `)
        .appendTo('head');

    $(document).on('mouseenter', '.card', function () {
        $(this).addClass('bouncing');
    }).on('animationend', '.card', function () {
        $(this).removeClass('bouncing');
    });


    /* ═══════════════════════════════════════════════════════
       10. CLICK ALERT on team cards
    ═══════════════════════════════════════════════════════ */
    $(document).on('click', '#team .card', function () {
        const name = $(this).find('.card-title').text();
        alert('👤 You clicked on: ' + name);
    });


    /* ═══════════════════════════════════════════════════════
       11. DOUBLE-CLICK to enlarge a card
    ═══════════════════════════════════════════════════════ */
    $(document).on('dblclick', '.card', function () {
        const $c = $(this);
        if ($c.data('enlarged')) {
            $c.animate({ fontSize: '1rem' }, 300).css('zIndex', '');
            $c.data('enlarged', false);
        } else {
            $c.animate({ fontSize: '1.15rem' }, 300).css('zIndex', 10);
            $c.data('enlarged', true);
        }
    });


    /* ═══════════════════════════════════════════════════════
       12. CLICK TEAM MEMBER → highlight, remove siblings'
    ═══════════════════════════════════════════════════════ */
    $(document).on('click', '#team .card', function (e) {
        e.stopPropagation();        // prevent the alert above from also firing — swap order if needed
        $('#team .card').removeClass('card-highlight');
        $(this).addClass('card-highlight');
    });


    /* ═══════════════════════════════════════════════════════
       13. DELETE team member cards (protect the leader)
           Leader: Hassan Farsi  (first card = president slot)
    ═══════════════════════════════════════════════════════ */
    $('#team .card').each(function () {
        const title = $(this).find('.card-title').text().toLowerCase();
        if (!title.includes('president')) {          // protect the president card
            $(this).find('.card-body').append(
                '<button class="btn btn-outline-danger btn-sm mt-2 delete-member">' +
                '<i class="bi bi-trash"></i> Remove</button>'
            );
        }
    });

    $(document).on('click', '.delete-member', function (e) {
        e.stopPropagation();
        const $card = $(this).closest('.col-md-4');
        if (confirm('Remove this member?')) {
            $card.fadeOut(500, function () { $(this).remove(); });
        }
    });


    /* ═══════════════════════════════════════════════════════
       14. STYLE first & last activity/cell cards differently
    ═══════════════════════════════════════════════════════ */
    $('#cells .card:first').css({ borderTop: '4px solid #0d6efd' });
    $('#cells .card:last').css({ borderTop: '4px solid #ffc107' });


    /* ═══════════════════════════════════════════════════════
       15. .find() — modify icon inside each cell card
    ═══════════════════════════════════════════════════════ */
    $('#cells .card').each(function () {
        $(this).find('i').css({ transition: 'transform .3s' });
    });
    $(document).on('mouseenter', '#cells .card', function () {
        $(this).find('i').css('transform', 'rotate(15deg) scale(1.2)');
    }).on('mouseleave', '#cells .card', function () {
        $(this).find('i').css('transform', '');
    });


    /* ═══════════════════════════════════════════════════════
       16. .parent() — change card bg when button inside is clicked
    ═══════════════════════════════════════════════════════ */
    $(document).on('click', '#competitions .btn-outline-primary', function () {
        $(this).parent().parent()
               .css({ background: 'linear-gradient(135deg,#e7f3ff,#f0e6ff)' });
    });


    /* ═══════════════════════════════════════════════════════
       17. COUNT cards & display number
    ═══════════════════════════════════════════════════════ */
    const totalCards = 5;
    $('#cells').before(
        '<div class="text-center py-2 text-muted">' +
        '<small><i class="bi bi-grid-3x3-gap-fill me-1"></i>' +
        'Total cards on this page: <strong id="card-count">' + totalCards + '</strong></small></div>'
    );


    /* ═══════════════════════════════════════════════════════
       18. CHAINING — hide → color → fadeIn on About heading
    ═══════════════════════════════════════════════════════ */
    $('#about h2').hide().css('color', '#6f42c1').fadeIn(1000);


    /* ═══════════════════════════════════════════════════════
       19. CHAINING — animate & style first competition card
    ═══════════════════════════════════════════════════════ */
    $('#competitions .card').first()
        .hide()
        .css({ borderLeft: '4px solid #0d6efd' })
        .fadeIn(900)
        .find('.card-title')
        .css('color', '#0d6efd');


    /* ═══════════════════════════════════════════════════════
       20. CHAINING — multiple CSS on all cells cards
    ═══════════════════════════════════════════════════════ */
    $('#cells .card').css({ borderRadius: '12px', overflow: 'hidden' })
                     .find('.card-title').css({ fontWeight: '700', fontSize: '1.05rem' });


    /* ═══════════════════════════════════════════════════════
       21. DYNAMICALLY ADD a new activity card to Cells section
    ═══════════════════════════════════════════════════════ */
    const $newCard = $(
        '<div class="col-md-3" id="new-activity-col">' +
        '  <div class="card h-100 shadow-sm border-primary">' +
        '    <div class="card-body text-center">' +
        '      <i class="bi bi-robot display-5 text-primary"></i>' +
        '      <h5 class="card-title mt-3 text-primary">AI & Robotics</h5>' +
        '      <p class="card-text">Explore artificial intelligence, automation, and the future of smart machines.</p>' +
        '      <span class="badge bg-primary">New Cell</span>' +
        '    </div>' +
        '  </div>' +
        '</div>'
    ).hide();

    $('#cells .row').append($newCard);
    $newCard.fadeIn(1000);


    /* ═══════════════════════════════════════════════════════
       22. HIDE / SHOW section via button
    ═══════════════════════════════════════════════════════ */
    $('#cells').before(
        '<div class="text-center pb-3">' +
        '<button id="toggle-cells" class="btn btn-sm btn-outline-primary">' +
        '<i class="bi bi-eye-slash me-1"></i>Hide Cells Section</button></div>'
    );

    $(document).on('click', '#toggle-cells', function () {
        const $section = $('#cells');
        if ($section.is(':visible')) {
            $section.slideUp(400);
            $(this).html('<i class="bi bi-eye me-1"></i>Show Cells Section');
        } else {
            $section.slideDown(400);
            $(this).html('<i class="bi bi-eye-slash me-1"></i>Hide Cells Section');
        }
    });


    /* ═══════════════════════════════════════════════════════
       23. TOOLTIP on social icons
    ═══════════════════════════════════════════════════════ */
    $('footer a .bi-facebook').closest('a')
        .addClass('social-tooltip').attr('data-tip', 'Follow on Facebook');
    $('footer a .bi-instagram').closest('a')
        .addClass('social-tooltip').attr('data-tip', 'Follow on Instagram');
    $('footer a .bi-linkedin').closest('a')
        .addClass('social-tooltip').attr('data-tip', 'Connect on LinkedIn');

    // Also on team cards
    $('#team .btn-outline-dark').each(function () {
        const icon = $(this).find('i').attr('class') || '';
        let tip = 'Social link';
        if (icon.includes('linkedin')) tip = 'LinkedIn Profile';
        if (icon.includes('github'))   tip = 'GitHub Profile';
        $(this).addClass('social-tooltip').attr('data-tip', tip);
    });


    /* ═══════════════════════════════════════════════════════
       24. KEYBOARD EVENT — change hero bg on key press
    ═══════════════════════════════════════════════════════ */
    const heroBgs = [
        "linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.6)), url('/Assets/Shrodinger_T.png')",
        "linear-gradient(rgba(13,110,253,.55),rgba(111,66,193,.55)), url('/Assets/Shrodinger_T.png')",
        "linear-gradient(rgba(25,135,84,.55),rgba(13,110,253,.55)),  url('/Assets/Shrodinger_T.png')",
        "linear-gradient(rgba(220,53,69,.55),rgba(255,193,7,.35)),   url('/Assets/Shrodinger_T.png')"
    ];
    let bgIdx = 0;

    $(document).on('keydown', function (e) {
        if (e.key === 'b' || e.key === 'B') {
            bgIdx = (bgIdx + 1) % heroBgs.length;
            $('.hero').css({
                backgroundImage: heroBgs[bgIdx],
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            });
        }
    });


    /* ═══════════════════════════════════════════════════════
       25. HERO BACKGROUND IMAGE SLIDER
    ═══════════════════════════════════════════════════════ */
    const heroImages = [
        "/Assets/Shrodinger_T.png",
        "/Assets/MSC LOGO.png"         // add more paths as needed
    ];
    let heroImgIdx = 0;
    setInterval(function () {
        heroImgIdx = (heroImgIdx + 1) % heroImages.length;
        $('.hero').animate({ opacity: 0 }, 600, function () {
            $(this).css('backgroundImage',
                'linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.6)), url("' + heroImages[heroImgIdx] + '")'
            ).animate({ opacity: 1 }, 600);
        });
    }, 6000);


    /* ═══════════════════════════════════════════════════════
       26. PARALLAX SCROLLING on hero
    ═══════════════════════════════════════════════════════ */
    $(window).on('scroll.parallax', function () {
        const scrolled = $(this).scrollTop();
        $('.hero').css('backgroundPositionY', (scrolled * 0.4) + 'px');
    });


    /* ═══════════════════════════════════════════════════════
       27. SECTIONS FADE IN on viewport enter
    ═══════════════════════════════════════════════════════ */
    function checkVisible() {
        $('section').each(function () {
            const top    = $(this).offset().top;
            const bottom = top + $(this).outerHeight();
            const viewTop    = $(window).scrollTop();
            const viewBottom = viewTop + $(window).height();
            if (bottom > viewTop && top < viewBottom) {
                $(this).addClass('visible');
            }
        });
    }
    checkVisible();
    $(window).on('scroll.fade', checkVisible);


    /* ═══════════════════════════════════════════════════════
       28. MODAL POPUP after 10 seconds
    ═══════════════════════════════════════════════════════ */
    $('body').append(`
        <div id="welcome-modal" style="
            display:none; position:fixed; inset:0; background:rgba(0,0,0,.5);
            z-index:3000; align-items:center; justify-content:center;">
          <div class="card shadow-lg p-4 text-center" style="max-width:420px;margin:auto;border-radius:16px">
            <i class="bi bi-stars display-4 text-warning"></i>
            <h4 class="fw-bold mt-2">Welcome to Math & Science Club!</h4>
            <p class="text-muted">Applications are open. Join a community of curious minds.</p>
            <a href="joinUs.html" class="btn btn-primary">Register Now</a>
            <button id="close-modal" class="btn btn-link text-muted mt-1">Maybe later</button>
          </div>
        </div>
    `);

    setTimeout(function () {
        $('#welcome-modal').css('display', 'flex').hide().fadeIn(500);
    }, 10000);

    $(document).on('click', '#close-modal, #welcome-modal', function (e) {
        if ($(e.target).is('#close-modal') || $(e.target).is('#welcome-modal')) {
            $('#welcome-modal').fadeOut(400);
        }
    });


    /* ═══════════════════════════════════════════════════════
       END
    ═══════════════════════════════════════════════════════ */
});