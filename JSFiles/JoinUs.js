/* ============================================================
   Math & Science Club — joinUs.js
   ============================================================ */

/* ── Bootstrap validation ──────────────────────────────────── */
(() => {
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


/* ── Image Preview ─────────────────────────────────────────── */
const photoInput = document.getElementById('photo');
if (photoInput) {
    photoInput.addEventListener('change', function (event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function () {
            const img = document.getElementById('photoPreview');
            img.src = reader.result;
            img.style.display = 'block';
        };
        reader.readAsDataURL(file);
    });
}


/* ── Password strength indicator ──────────────────────────── */
$(document).ready(function () {

    const $pwd = $('input[name="password"]');
    const $bar = $('<div style="height:5px;border-radius:4px;margin-top:6px;transition:all .3s;" id="pwd-strength"></div>');
    $pwd.after($bar);
    $('<small id="pwd-hint" class="text-muted"></small>').insertAfter($bar);

    $pwd.on('input', function () {
        const val = $(this).val();
        let strength = 0;
        if (val.length >= 8)            strength++;
        if (/[A-Z]/.test(val))          strength++;
        if (/[0-9]/.test(val))          strength++;
        if (/[^A-Za-z0-9]/.test(val))   strength++;

        const colors = ['#dc3545', '#fd7e14', '#ffc107', '#198754'];
        const labels = ['Weak', 'Fair', 'Good', 'Strong'];
        $bar.css({ width: (strength * 25) + '%', background: colors[strength - 1] || '#dee2e6' });
        $('#pwd-hint').text(strength > 0 ? labels[strength - 1] : '');
    });


    /* ── Confirm password field ───────────────────────────── */
    $('<div class="col-md-6 mt-0" id="confirm-pwd-col">' +
        '  <label class="form-label">Confirm Password</label>' +
        '  <input type="password" class="form-control" id="confirmPassword" placeholder="Re-enter password">' +
        '  <div class="invalid-feedback">Passwords do not match.</div>' +
        '</div>').insertAfter($pwd.closest('.col-md-6'));

    $(document).on('input', '#confirmPassword', function () {
        const match = $(this).val() === $pwd.val();
        $(this).toggleClass('is-invalid', !match)
               .toggleClass('is-valid', match);
    });


    /* ── Validate passwords match on submit, then let form submit ── */
    $('#registrationForm').on('submit', function (e) {
        const pwd     = $pwd.val();
        const confirm = $('#confirmPassword').val();
        if (pwd !== confirm) {
            e.preventDefault();
            e.stopPropagation();
            $('#confirmPassword').addClass('is-invalid');
        }
        // if passwords match and form is valid, submit proceeds normally to /register
    });


    /* ── Card hover effect ────────────────────────────────── */
    $('<style>').text(`
        .card { transition: box-shadow .3s; }
        .card:hover { box-shadow: 0 8px 24px rgba(0,0,0,.12) !important; }
    `).appendTo('head');

});