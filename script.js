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
});