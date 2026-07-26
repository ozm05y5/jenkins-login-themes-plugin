(() => {
    "use strict";

    function initDraculaLogin() {
        const username = document.querySelector(
            'input[name="j_username"]'
        );

        const password = document.querySelector(
            'input[name="j_password"]'
        );

        if (username) {
            username.placeholder = "Enter your username";
        }

        if (password) {
            password.placeholder = "Enter your password";
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initDraculaLogin
        );
    } else {
        initDraculaLogin();
    }
})();