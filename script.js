document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item-dropdown');

    navItems.forEach(item => {
        const menuName = item.getAttribute('data-menu');
        const menu = document.getElementById('menu-' + menuName);

        if (menu) {
            // Mostrar menú al pasar el mouse
            item.addEventListener('mouseenter', function() {
                // Cerrar todos los menús primero
                document.querySelectorAll('.dropdown-menu').forEach(m => {
                    m.classList.remove('active');
                });
                // Abrir el menú actual
                menu.classList.add('active');
            });

            // Ocultar menú al salir
            item.addEventListener('mouseleave', function() {
                menu.classList.remove('active');
            });
        }
    });

    // Cerrar menús al hacer clic fuera
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-item-dropdown')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.classList.remove('active');
            });
        }
    });

    const sidebar = document.querySelector('.sidebar');
    if (sidebar && !sidebar.querySelector('.sidebar-track')) {
        const cards = Array.from(sidebar.querySelectorAll('.sidebar-card'));

        if (cards.length > 0) {
            const track = document.createElement('div');
            track.className = 'sidebar-track';

            const group = document.createElement('div');
            group.className = 'sidebar-group';

            cards.forEach(card => {
                group.appendChild(card);
            });

            const clone = group.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');

            sidebar.textContent = '';
            track.appendChild(group);
            track.appendChild(clone);
            sidebar.appendChild(track);

            const updateSidebarTrack = () => {
                const distance = group.scrollHeight;
                track.style.setProperty('--sidebar-scroll-distance', `${distance}px`);

                const duration = Math.max(18, Math.round(distance / 18));
                track.style.setProperty('--sidebar-duration', `${duration}s`);
            };

            updateSidebarTrack();

            if (typeof ResizeObserver !== 'undefined') {
                const resizeObserver = new ResizeObserver(updateSidebarTrack);
                resizeObserver.observe(group);
            } else {
                window.addEventListener('resize', updateSidebarTrack);
            }
        }
    }
});