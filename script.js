const cities = [
    'São Paulo, SP',
    'Rio de Janeiro, RJ',
    'Belo Horizonte, MG',
    'Brasília, DF',
    'Curitiba, PR',
    'Porto Alegre, RS',
    'Salvador, BA',
    'Fortaleza, CE',
    'Recife, PE',
    'Goiânia, GO',
    'Manaus, AM',
    'Belém, PA',
    'Florianópolis, SC',
    'Vitória, ES',
    'Campinas, SP'
];

const names = [
    'Carlos M.',
    'Roberto S.',
    'Fernando L.',
    'Diego P.',
    'André T.',
    'Lucas R.',
    'Paulo H.',
    'Marcelo A.',
    'Rafael C.',
    'Bruno F.',
    'Gustavo P.',
    'Ricardo N.',
    'Thiago L.',
    'Eduardo M.',
    'Felipe S.'
];

let notificationCount = 0;

function createNotification() {
    const name = names[Math.floor(Math.random() * names.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const id = Date.now() + notificationCount++;
    
    const container = document.getElementById('notification-container');
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.id = `notification-${id}`;
    
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
            </div>
            <div class="notification-info">
                <p class="notification-name">${name}</p>
                <p class="notification-city">de ${city}</p>
                <p class="notification-message">acabou de comprar o ebook! 🔥</p>
            </div>
            <button class="notification-close" onclick="removeNotification(${id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        const notif = document.getElementById(`notification-${id}`);
        if (notif) {
            notif.classList.add('exiting');
            setTimeout(() => {
                notif.remove();
            }, 500);
        }
    }, 5000);
}

function removeNotification(id) {
    const notif = document.getElementById(`notification-${id}`);
    if (notif) {
        notif.classList.add('exiting');
        setTimeout(() => {
            notif.remove();
        }, 500);
    }
}

function handlePurchase() {
    window.location.href = 'https://pay.hotmart.com/D101809074X?bid=1759595072834';
}

function scrollToPurchase() {
    const section = document.getElementById('purchase-section');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

setTimeout(createNotification, 2000);

setInterval(createNotification, 10000);
