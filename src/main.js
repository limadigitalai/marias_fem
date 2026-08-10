import './css/variables.css'
import './css/reset.css'
import './css/typography.css'
import './css/layout.css'
import './css/components.css'
import './ads-loader.js'
import './global-ui.js'
import { renderHeader, renderFooter, renderAboutSection } from './components.js'

document.querySelector('#app').innerHTML = `
    ${renderHeader('/')}

    <main class="container">
        <div class="ad-slot"></div>

        <section class="hero text-center">
            <span class="hero-badge">✨ Portal de Saúde & Bem-Estar</span>
            <h1 class="hero-title">Saúde Feminina com Acolhimento e Ciência</h1>
            <p class="hero-subtitle">
                Informação segura sobre contracepção, ciclo menstrual e bem-estar íntimo. 
                Conteúdo revisado para cuidar de você em todas as fases.
            </p>
        </section>

        <section id="categorias">
            <div class="section-title text-center">
                <h3>Principais Temas</h3>
            </div>
            
            <div class="category-grid">
                <article class="card">
                    <div class="card-image card-image-pink">
                        <span class="card-tag">Planejamento</span>
                        <span class="card-icon">💊</span>
                    </div>
                    <div class="card-content">
                        <h4 class="card-title">Métodos Contraceptivos</h4>
                        <p>Entenda as diferenças entre pílula, DIU, implantes e preservativos. Escolha com segurança e orientação médica.</p>
                        <a href="/metodos-contraceptivos.html" class="btn btn-primary btn-sm">Ler Guia Completo</a>
                    </div>
                </article>

                <article class="card">
                    <div class="card-image card-image-peach">
                        <span class="card-tag">Autoconhecimento</span>
                        <span class="card-icon">📅</span>
                    </div>
                    <div class="card-content">
                        <h4 class="card-title">Ciclo e Hormônios</h4>
                        <p>Como funciona seu ciclo menstrual? Desvenda a TPM, ovulação e o equilíbrio hormonal natural.</p>
                        <a href="/ciclo-hormonios.html" class="btn btn-primary btn-sm">Entender Meu Ciclo</a>
                    </div>
                </article>

                <article class="card">
                    <div class="card-image card-image-lavender">
                        <span class="card-tag">Prevenção</span>
                        <span class="card-icon">🌸</span>
                    </div>
                    <div class="card-content">
                        <h4 class="card-title">Saúde Íntima</h4>
                        <p>Prevenção de infecções, cuidados diários e tudo sobre a saúde da sua região íntima sem tabus.</p>
                        <a href="/saude-intima.html" class="btn btn-primary btn-sm">Ver Dicas de Cuidado</a>
                    </div>
                </article>

                <article class="card">
                    <div class="card-image card-image-yellow">
                        <span class="card-tag">Maternidade</span>
                        <span class="card-icon">👶</span>
                    </div>
                    <div class="card-content">
                        <h4 class="card-title">Pós-Parto</h4>
                        <p>Apoio para o puerpério, recuperação física e emocional, e retorno à vida sexual saudável.</p>
                        <a href="/pos-parto.html" class="btn btn-primary btn-sm">Guia de Recuperação</a>
                    </div>
                </article>
            </div>
        </section>


        <div class="ad-slot" style="margin-top: 4rem;"></div>

        ${renderAboutSection()}
    </main>

    ${renderFooter()}
`