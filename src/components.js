export function renderHeader(currentPage = '') {
    const navItems = [
        { href: '/metodos-contraceptivos.html', label: 'Métodos Contraceptivos' },
        { href: '/ciclo-hormonios.html', label: 'Ciclo e Hormônios' },
        { href: '/saude-intima.html', label: 'Saúde Íntima' },
        { href: '/pos-parto.html', label: 'Pós-Parto' },
        { href: '/privacidade.html', label: 'Privacidade' }
    ];

    const navLinks = navItems.map(item => {
        const isActive = currentPage === item.href;
        return `<li><a href="${item.href}" class="${isActive ? 'active' : ''}">${item.label}</a></li>`;
    }).join('');

    return `
        <header class="site-header">
            <div class="container">
                <div class="logo">
                    <a href="/">
                        <h1>Marias Store</h1>
                    </a>
                </div>
                <nav class="site-nav">
                    <ul>
                        ${navLinks}
                    </ul>
                </nav>
            </div>
        </header>
    `;
}

export function renderFooter() {
    return `
        <footer class="site-footer">
            <div class="container">
                <div class="footer-links">
                    <a href="/#sobre">Sobre</a>
                    <a href="/#sobre">Contato</a>
                    <a href="/privacidade.html">Política de Privacidade</a>
                </div>
                <div class="disclaimer-medical">
                    <p>
                        <strong>AVISO MÉDICO IMPORTANTE:</strong> O conteúdo deste site (Marias Store) tem caráter meramente informativo e educacional. 
                        Nenhuma informação aqui substitui a consulta, diagnóstico ou tratamento por um profissional de saúde qualificado. 
                        Em caso de dúvidas sobre sua saúde, consulte sempre seu médico ou ginecologista.
                    </p>
                </div>
                <p class="copyright">&copy; 2026 Marias Store. Todos os direitos reservados.</p>
            </div>
        </footer>
    `;
}

export function renderBreadcrumbs(items) {
    const links = items.map((item, index) => {
        if (index === items.length - 1) {
            return `<span>${item.label}</span>`;
        }
        return `<a href="${item.href}">${item.label}</a>`;
    }).join(' > ');

    return `<div class="breadcrumbs"><a href="/">Home</a> > ${links}</div>`;
}

export function renderAboutSection() {
    return `
        <section id="sobre" class="about-section">
            <div class="section-title text-center">
                <h3>Sobre & Privacidade</h3>
            </div>
            <div class="about-content">
                <h4>Sobre o Marias Store</h4>
                <p>O Marias Store nasceu com a missão de empoderar mulheres através do conhecimento. 
                    Nossos conteúdos são produzidos com base em evidências científicas e revisados para garantir precisão e acolhimento.</p>
                
                <h4>Política de Privacidade</h4>
                <p>Levamos sua privacidade a sério. Não coletamos dados pessoais sensíveis sem seu consentimento. 
                    Utilizamos cookies apenas para melhorar a experiência de navegação e exibir anúncios relevantes.</p>
            </div>
        </section>
    `;
}