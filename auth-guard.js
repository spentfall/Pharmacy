(function () {
    const userJson = localStorage.getItem('pms_user');
    const currentPage = window.location.pathname.split('/').pop();

    if (!userJson && currentPage !== 'login.html') {
        window.location.href = 'login.html';
        return;
    }

    if (userJson) {
        const user = JSON.parse(userJson);

        // Update UI with user info if elements exist
        document.addEventListener('DOMContentLoaded', () => {
            const userNameElements = document.querySelectorAll('.user-name-display');
            const userRoleElements = document.querySelectorAll('.user-role-display');
            const userAvatarElements = document.querySelectorAll('.user-avatar-display');

            userNameElements.forEach(el => el.textContent = user.name);
            userRoleElements.forEach(el => el.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1));
            userAvatarElements.forEach(el => {
                if (el.tagName === 'IMG') {
                    el.src = user.avatar;
                } else {
                    el.innerHTML = `<img src="${user.avatar}" alt="Avatar">`;
                }
            });

            // Role-based access control (File Based)
            if (user.role === 'pharmacist') {
                if (currentPage.startsWith('admin-') || currentPage.startsWith('cashier-') || currentPage === 'index.html') {
                    window.location.href = 'pharmacist-dashboard.html';
                }
            } else if (user.role === 'cashier') {
                if (currentPage.startsWith('admin-') || currentPage.startsWith('pharmacist-') || currentPage === 'index.html') {
                    window.location.href = 'cashier-dashboard.html';
                }
            } else if (user.role === 'admin') {
                // Admin can see admin- and maybe read-only others, but let's redirect them back to their dash if they wander
                if (currentPage.startsWith('pharmacist-') || currentPage.startsWith('cashier-')) {
                    window.location.href = 'admin-dashboard.html';
                }
            }
        });
    }
})();

function logout() {
    localStorage.removeItem('pms_user');
    window.location.href = 'login.html';
}
