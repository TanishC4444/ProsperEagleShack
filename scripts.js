const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyARZ2FkmXFNoOXiRHpYjTZZQJw74o5YT7Y',
    authDomain: 'eagle-shack.firebaseapp.com',
    databaseURL: 'https://eagle-shack-default-rtdb.firebaseio.com',
    projectId: 'eagle-shack',
    storageBucket: 'eagle-shack.firebasestorage.app',
    messagingSenderId: '102815168895',
    appId: '1:102815168895:web:367f184ca02e2d9f19824a',
    measurementId: 'G-W9J8MG3CZT'
};

const FALLBACK_ANNOUNCEMENTS = [
    { id: 19, date: '2026-08-10', priority: 'important', title: 'Welcome Back! Eagle Shack Reopens', content: 'Eagle Shack is open for the 2026–2027 school year with snacks, drinks, candy, and spirit wear during lunch.' },
    { id: 20, date: '2026-08-21', priority: 'normal', title: 'Football Season Concessions Kickoff', content: 'The Eagle Shack concession crew is back for Prosper Eagles home games this fall.' },
    { id: 21, date: '2026-08-28', priority: 'normal', title: 'New Spirit Wear Has Arrived', content: 'New hoodies, shirts, caps, and lanyards are available while supplies last.' }
];

const FALLBACK_OPPORTUNITIES = [
    { id: 27, date: '2025-09-10', time: '17:30', type: 'volunteer', title: 'Back to School Night Info Table', location: 'Prosper HS Commons', slots: 4, contact: 'Eagle Shack Club Advisor', description: 'Welcome families, share store information, and help with the Eagle Shack table.' },
    { id: 30, date: '2025-10-10', time: '18:00', type: 'event', title: 'Homecoming Game Concessions', location: 'Prosper Eagle Stadium', slots: 15, contact: 'Eagle Shack Club Advisor', description: 'Serve guests, handle transactions, and keep the concession stand stocked.' },
    { id: 33, date: '2025-11-06', time: '08:00', type: 'event', title: 'Fall Blood Drive Volunteer', location: 'Prosper HS Gymnasium', slots: 12, contact: 'Eagle Shack Club Advisor', description: 'Help with donor check-in, directions, and post-donation snacks.' },
    { id: 2, date: '2025-12-13', time: '08:00', type: 'event', title: 'Holiday Food Bank Packing', location: 'North Texas Food Bank, Plano', slots: 15, contact: 'Eagle Shack Club Advisor', description: 'Sort and pack holiday meal boxes for North Texas families.' },
    { id: 6, date: '2026-02-14', time: '10:00', type: 'event', title: 'Valentine’s Senior Center Delivery', location: 'Prosper Senior Center', slots: 12, contact: 'Eagle Shack Club Advisor', description: 'Assemble and deliver treat bags for senior-center residents.' },
    { id: 13, date: '2026-03-09', time: '08:00', type: 'event', title: 'Spring Blood Drive Volunteer', location: 'Prosper HS Gymnasium', slots: 15, contact: 'Eagle Shack Club Advisor', description: 'Support donor check-in and the refreshment station.' },
    { id: 18, date: '2026-08-03', time: '11:00', type: 'volunteer', title: 'Cashier & Sales Volunteer Sign-Ups', location: 'Eagle Shack', slots: 10, contact: 'Eagle Shack Club President', description: 'Help with the register, stocking, and customer service during lunch.' },
    { id: 20, date: '2026-08-29', time: '18:00', type: 'event', title: 'Season Opener Concessions', location: 'Prosper Eagle Stadium', slots: 12, contact: 'Eagle Shack Club Advisor', description: 'Kick off football season with the Eagle Shack concession crew.' },
    { id: 23, date: '2026-10-09', time: '18:00', type: 'event', title: 'Homecoming Week Concessions', location: 'Prosper Eagle Stadium', slots: 15, contact: 'Eagle Shack Club Advisor', description: 'Join the crew for the busiest home-game concession shift of the season.' },
    { id: 24, date: '2026-11-14', time: '08:00', type: 'event', title: 'Food Bank Volunteer Day', location: 'North Texas Food Bank, Plano', slots: 15, contact: 'Eagle Shack Club Advisor', description: 'Sort donations and pack boxes ahead of the holidays.' },
    { id: 25, date: '2026-12-05', time: '10:00', type: 'event', title: 'Holiday Gift Bags for Seniors', location: 'Prosper Senior Center', slots: 12, contact: 'Eagle Shack Club Advisor', description: 'Assemble and deliver holiday treat bags for local seniors.' }
];

let opportunityRecords = FALLBACK_OPPORTUNITIES;

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initProductCatalog();
    initYears();
    initFirebase();
});

function initNavigation() {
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
}

function initProductCatalog() {
    const search = document.querySelector('[data-product-search]');
    const chips = [...document.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('[data-category]')];
    const noResults = document.querySelector('[data-no-results]');
    let activeFilter = 'all';
    const applyFilters = () => {
        const query = (search?.value || '').trim().toLowerCase();
        let visibleCards = 0;
        cards.forEach((card) => {
            const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
            const products = [...card.querySelectorAll('[data-product]')];
            let visibleProducts = 0;
            products.forEach((product) => {
                const matches = !query || product.textContent.toLowerCase().includes(query);
                product.hidden = !matches;
                if (matches) visibleProducts += 1;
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
        applyFilters();
    }));
    search?.addEventListener('input', applyFilters);
}

function initYears() {
    document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
    document.querySelectorAll('[data-event-year]').forEach((select) => select.addEventListener('change', renderOpportunityBoards));
}

function initFirebase() {
    if (!window.firebase) {
        setFirebaseStatus('Archive mode · Firebase SDK unavailable', false);
        renderAnnouncements(FALLBACK_ANNOUNCEMENTS);
        renderOpportunityBoards();
        return;
    }
    try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        const database = firebase.database();
        firebase.auth().onAuthStateChanged((user) => {
            document.querySelectorAll('[data-auth-link]').forEach((link) => {
                link.href = user ? 'admindashboard.html' : 'login.html';
                link.textContent = user ? 'Admin dashboard' : 'Staff login';
            });
        });
        database.ref('announcements').on('value', (snapshot) => {
            const records = normalizeRecords(snapshot.val());
            renderAnnouncements(records.length ? records : FALLBACK_ANNOUNCEMENTS);
        }, () => renderAnnouncements(FALLBACK_ANNOUNCEMENTS));
        database.ref('opportunities').on('value', (snapshot) => {
            const records = normalizeRecords(snapshot.val());
            opportunityRecords = records.length ? records : FALLBACK_OPPORTUNITIES;
            setFirebaseStatus(`Live Firebase connected · ${opportunityRecords.length} opportunity records`, true);
            renderOpportunityBoards();
        }, () => {
            opportunityRecords = FALLBACK_OPPORTUNITIES;
            setFirebaseStatus('Archive mode · live Firebase data unavailable', false);
            renderOpportunityBoards();
        });
    } catch (error) {
        console.error('Firebase initialization error:', error);
        setFirebaseStatus('Archive mode · Firebase connection unavailable', false);
        renderAnnouncements(FALLBACK_ANNOUNCEMENTS);
        renderOpportunityBoards();
    }
}

function normalizeRecords(value) {
    if (!value) return [];
    return Array.isArray(value) ? value.filter(Boolean) : Object.values(value).filter(Boolean);
}

function parseDate(value) {
    return new Date(`${value}T12:00:00`);
}

function formatDate(value) {
    return parseDate(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(value) {
    if (!value) return 'Time TBD';
    const [hours, minutes] = value.split(':').map(Number);
    return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function renderAnnouncements(records) {
    const container = document.querySelector('[data-announcements]');
    if (!container) return;
    const today = new Date();
    const windowEnd = new Date(today); windowEnd.setDate(today.getDate() + 90);
    const windowStart = new Date(today); windowStart.setDate(today.getDate() - 45);
    let selected = records.filter((item) => {
        const date = parseDate(item.date);
        return date >= windowStart && date <= windowEnd;
    }).sort((a, b) => parseDate(a.date) - parseDate(b.date)).slice(0, 3);
    if (!selected.length) selected = [...records].sort((a, b) => parseDate(b.date) - parseDate(a.date)).slice(0, 3);
    container.replaceChildren(...selected.map(createAnnouncementCard));
}

function createAnnouncementCard(item) {
    const article = document.createElement('article');
    article.className = `announcement-card priority-${item.priority || 'normal'}`;
    const meta = document.createElement('div'); meta.className = 'announcement-meta';
    const date = document.createElement('span'); date.textContent = formatDate(item.date);
    const priority = document.createElement('span'); priority.textContent = item.priority || 'update';
    meta.append(date, priority);
    const title = document.createElement('h3'); title.textContent = item.title;
    const content = document.createElement('p'); content.textContent = item.content;
    article.append(meta, title, content);
    return article;
}

function renderOpportunityBoards() {
    document.querySelectorAll('[data-opportunities]').forEach((container) => {
        const select = container.closest('section')?.querySelector('[data-event-year]');
        const year = select?.value || 'all';
        const mode = container.dataset.mode || 'all';
        const records = opportunityRecords.filter((item) => {
            const yearMatches = year === 'all' || String(item.date || '').startsWith(year);
            const modeMatches = mode === 'all' || item.type === 'event';
            return yearMatches && modeMatches;
        }).sort((a, b) => parseDate(b.date) - parseDate(a.date));
        if (!records.length) {
            const empty = document.createElement('div'); empty.className = 'data-empty'; empty.textContent = 'No events match this filter.';
            container.replaceChildren(empty);
            return;
        }
        container.replaceChildren(...records.map(createEventCard));
    });
}

function createEventCard(item) {
    const article = document.createElement('article');
    article.className = 'event-card';
    const isPast = parseDate(item.date) < new Date();
    const top = document.createElement('div'); top.className = 'event-card-top';
    const type = document.createElement('span'); type.className = `event-type type-${item.type || 'event'}`; type.textContent = item.type || 'event';
    const status = document.createElement('span'); status.className = `event-status ${isPast ? 'is-past' : 'is-upcoming'}`; status.textContent = isPast ? 'Archive' : 'Upcoming';
    top.append(type, status);
    const title = document.createElement('h3'); title.textContent = item.title;
    const details = document.createElement('div'); details.className = 'event-details';
    const detailItems = [["fa-calendar", formatDate(item.date)], ["fa-clock", formatTime(item.time)], ["fa-location-dot", item.location || 'Location TBD']];
    detailItems.forEach(([icon, text]) => { const row = document.createElement('span'); const i = document.createElement('i'); i.className = `fa-solid ${icon}`; row.append(i, document.createTextNode(text)); details.append(row); });
    const description = document.createElement('p'); description.textContent = item.description || '';
    const footer = document.createElement('div'); footer.className = 'event-card-footer';
    const slots = document.createElement('span'); slots.textContent = `${item.slots || '—'} slots listed`;
    const apply = document.createElement('a'); apply.href = 'https://forms.gle/EPBGM72j72t2ghzt6'; apply.target = '_blank'; apply.rel = 'noopener'; apply.textContent = isPast ? 'View application' : 'Apply now';
    footer.append(slots, apply);
    article.append(top, title, details, description, footer);
    return article;
}

function setFirebaseStatus(message, connected) {
    document.querySelectorAll('[data-firebase-status]').forEach((node) => {
        node.textContent = message;
        node.closest('.live-source')?.classList.toggle('is-offline', !connected);
    });
}
