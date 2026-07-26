(() => {
    "use strict";

    function initDraculaLogin() {
        const username = document.querySelector('input[name="j_username"]');
        const password = document.querySelector('input[name="j_password"]');

        if (username) {
            username.placeholder = "Enter your username";
        }

        if (password) {
            password.placeholder = "Enter your password";

            // 1. Create a wrapper to hold the password field and the icon
            const wrapper = document.createElement('div');
            wrapper.className = 'dracula-password-wrapper';

            // 2. Insert wrapper into the DOM and move the password input inside it
            password.parentNode.insertBefore(wrapper, password);
            wrapper.appendChild(password);

            // 3. Create the clickable toggle button
            const toggleIcon = document.createElement('div');
            toggleIcon.className = 'dracula-password-toggle';

            // Default Eye Icon (Hidden Password)
            const iconHidden = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9693a8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;

            // Eye-off Icon (Visible Password)
            const iconVisible = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#bd93f9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/></svg>`;

            toggleIcon.innerHTML = iconHidden;
            wrapper.appendChild(toggleIcon);

            // 4. Listen for clicks to toggle visibility
            toggleIcon.addEventListener('click', function () {
                const isPassword = password.getAttribute('type') === 'password';

                password.setAttribute('type', isPassword ? 'text' : 'password');
                toggleIcon.innerHTML = isPassword ? iconVisible : iconHidden;
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initDraculaLogin);
    } else {
        initDraculaLogin();
    }
})();