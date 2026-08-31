document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-menu]');
    const header = document.querySelector('[data-header]');
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
            menuToggle.querySelector('i')?.classList.toggle('fa-bars', !isOpen);
            menuToggle.querySelector('i')?.classList.toggle('fa-xmark', isOpen);
        });
        menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
            menu.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        }));
    }
    const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 16);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    const search = document.querySelector('[data-product-search]');
    const chips = [...document.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('[data-category]')];
    const noResults = document.querySelector('[data-no-results]');
    let activeFilter = 'all';
    const applyProductFilters = () => {
        const query = (search?.value || '').trim().toLowerCase();
        let visibleCards = 0;
        cards.forEach((card) => {
            const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
            const products = [...card.querySelectorAll('[data-product]')];
            let visibleProducts = 0;
            products.forEach((product) => {
                const productMatches = !query || product.textContent.toLowerCase().includes(query);
                product.hidden = !productMatches;
                if (productMatches) visibleProducts += 1;
            });
            const cardMatches = categoryMatches && visibleProducts > 0;
            card.hidden = !cardMatches;
            if (cardMatches) visibleCards += 1;
        });
        if (noResults) noResults.hidden = visibleCards > 0;
    };
    chips.forEach((chip) => chip.addEventListener('click', () => {
        activeFilter = chip.dataset.filter;
        chips.forEach((item) => item.classList.toggle('is-active', item === chip));
        applyProductFilters();
    }));
    search?.addEventListener('input', applyProductFilters);
    document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
});
