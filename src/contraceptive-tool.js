/**
 * Marias Store - Interactive Contraceptive Quiz & Dynamic Comparator Table
 */

// Inject styles for Quiz and Table dynamically
const injectToolStyles = () => {
    if (document.getElementById('contraceptive-tool-styles')) return;

    const style = document.createElement('style');
    style.id = 'contraceptive-tool-styles';
    style.textContent = `
        /* Quiz Container */
        .quiz-card {
            background: linear-gradient(135deg, rgba(253, 235, 237, 0.7) 0%, rgba(243, 229, 245, 0.7) 100%);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius-lg);
            padding: 2.5rem;
            margin: 3rem 0;
            box-shadow: var(--shadow-medium);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            text-align: center;
        }

        .quiz-title {
            font-family: var(--font-family-heading);
            color: var(--color-primary-dark);
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }

        .quiz-desc {
            font-size: 0.95rem;
            color: var(--color-text-light);
            margin-bottom: 2rem;
        }

        .quiz-question-container {
            display: none;
            text-align: left;
            animation: fadeIn 0.4s ease-out;
        }

        .quiz-question-title {
            font-size: 1.2rem;
            font-weight: 600;
            color: var(--color-text);
            margin-bottom: 1.5rem;
            font-family: var(--font-family-body);
        }

        .quiz-options {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .quiz-option {
            background: var(--color-white);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius-md);
            padding: 1.2rem 1.5rem;
            cursor: pointer;
            transition: all var(--transition-fast);
            display: flex;
            align-items: center;
            gap: 1rem;
            font-family: var(--font-family-body);
            font-weight: 500;
            color: var(--color-text);
            box-shadow: var(--shadow-soft);
        }

        .quiz-option:hover {
            border-color: var(--color-primary);
            background-color: var(--color-primary-light);
            transform: translateX(5px);
        }

        .quiz-option-letter {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: rgba(216, 27, 96, 0.08);
            color: var(--color-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 0.9rem;
            transition: all var(--transition-fast);
        }

        .quiz-option:hover .quiz-option-letter {
            background: var(--gradient-primary);
            color: var(--color-white);
        }

        .quiz-result-container {
            display: none;
            animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }

        .quiz-result-badge {
            background: var(--gradient-primary);
            color: var(--color-white);
            padding: 4px 16px;
            border-radius: 99px;
            font-size: 0.75rem;
            font-weight: bold;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            display: inline-block;
            margin-bottom: 1rem;
        }

        .quiz-result-title {
            font-family: var(--font-family-heading);
            color: var(--color-primary-dark);
            font-size: 2rem;
            margin-bottom: 1rem;
            font-weight: 700;
        }

        .quiz-result-desc {
            font-size: 1.05rem;
            color: var(--color-text);
            line-height: 1.7;
            max-width: 650px;
            margin: 0 auto 2rem;
        }

        .quiz-recommendations {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-bottom: 2.5rem;
        }

        .rec-card {
            background: var(--color-white);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius-md);
            padding: 1.5rem;
            text-align: left;
            box-shadow: var(--shadow-soft);
        }

        .rec-card-title {
            font-size: 1.2rem;
            font-weight: 700;
            color: var(--color-primary);
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .rec-card-desc {
            font-size: 0.9rem;
            color: var(--color-text-light);
            line-height: 1.6;
        }

        /* Comparator Section */
        .comparator-section {
            margin: 4rem 0;
        }

        .comparator-title {
            font-family: var(--font-family-heading);
            color: var(--color-primary-dark);
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 1rem;
            text-align: center;
        }

        .comparator-filters {
            display: flex;
            justify-content: center;
            gap: 0.8rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }

        .filter-btn {
            background: var(--color-white);
            border: 1px solid var(--color-border);
            color: var(--color-text-light);
            padding: 0.6rem 1.4rem;
            border-radius: 99px;
            cursor: pointer;
            font-family: var(--font-family-body);
            font-weight: 600;
            font-size: 0.88rem;
            transition: all var(--transition-fast);
            box-shadow: var(--shadow-soft);
        }

        .filter-btn:hover, .filter-btn.active {
            border-color: var(--color-primary);
            background: var(--gradient-primary);
            color: var(--color-white);
            box-shadow: var(--shadow-glow);
        }

        /* Table Styling */
        .table-responsive {
            width: 100%;
            overflow-x: auto;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--color-border);
            box-shadow: var(--shadow-medium);
        }

        .comparison-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            background: var(--color-white);
            font-family: var(--font-family-body);
            font-size: 0.95rem;
        }

        .comparison-table th {
            background: var(--color-primary-dark);
            color: var(--color-white);
            padding: 1.2rem;
            font-weight: 600;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .comparison-table td {
            padding: 1.2rem;
            border-bottom: 1px solid var(--color-border);
            color: var(--color-text);
            transition: background var(--transition-fast);
        }

        .comparison-table tr {
            transition: all 0.3s ease;
        }

        .comparison-table tr:last-child td {
            border-bottom: none;
        }

        .comparison-table tr:hover td {
            background-color: var(--color-primary-light);
        }

        .badge-type {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 99px;
            font-size: 0.75rem;
            font-weight: bold;
        }

        .badge-type.hormonal {
            background-color: #E3F2FD;
            color: #1E88E5;
        }

        .badge-type.non-hormonal {
            background-color: #E8F5E9;
            color: #2E7D32;
        }

        .efficacy-value {
            font-weight: bold;
            font-size: 1.05rem;
        }

        .efficacy-value.perfect {
            color: var(--color-success);
        }

        .efficacy-value.typical {
            color: var(--color-primary);
        }

        @media (max-width: 768px) {
            .quiz-card {
                padding: 1.5rem;
            }
            .quiz-recommendations {
                grid-template-columns: 1fr;
            }
            .rec-card {
                padding: 1.2rem;
            }
            .comparison-table th, .comparison-table td {
                padding: 0.8rem;
                font-size: 0.85rem;
            }
        }
    `;
    document.head.appendChild(style);
};

// Quiz Definition
const quizQuestions = [
    {
        title: "1. Qual a sua facilidade/tolerância para lembrar de um contraceptivo com frequência regular?",
        options: [
            { text: "Prefiro total praticidade (não quero me preocupar no dia a dia)", score: { larc: 3, barrier: 0, oral: 0 } },
            { text: "Lembro de rotinas semanais ou mensais (adesivos, anéis, injeções)", score: { larc: 1, barrier: 0, oral: 2 } },
            { text: "Tenho disciplina total e posso tomar um comprimido todos os dias", score: { larc: 0, barrier: 1, oral: 3 } }
        ]
    },
    {
        title: "2. Em relação a hormônios sintéticos em seu corpo:",
        options: [
            { text: "Prefiro evitar totalmente os hormônios (foco não-hormonal)", score: { copper_diu: 4, barrier: 2, hormonal: 0 } },
            { text: "Não me importo com hormônios, desde que a dosagem seja muito baixa e local", score: { mirena: 4, larc: 2, oral: 1 } },
            { text: "Tudo bem em usar hormônios sistêmicos", score: { oral: 3, hormonal: 3, copper_diu: 0 } }
        ]
    },
    {
        title: "3. Quais são seus planos atuais de planejamento familiar (gravidez)?",
        options: [
            { text: "Não pretendo engravidar pelos próximos 3 a 5 anos", score: { larc: 4, copper_diu: 3, oral: 1 } },
            { text: "Tenho planos de engravidar nos próximos 12 meses", score: { barrier: 3, oral: 2, larc: 0 } },
            { text: "Não tenho certeza, prefiro um método fácil de suspender imediatamente", score: { oral: 3, barrier: 3, larc: 1 } }
        ]
    },
    {
        title: "4. Qual a sua preferência sobre o seu fluxo menstrual?",
        options: [
            { text: "Gostaria de interromper ou reduzir muito o sangramento e cólicas", score: { mirena: 4, oral: 3, copper_diu: 0 } },
            { text: "Prefiro manter meu fluxo e ciclo natural, sem interferência", score: { copper_diu: 4, barrier: 3, mirena: 0 } },
            { text: "Tanto faz, priorizo apenas a maior eficácia", score: { larc: 3, oral: 2, barrier: 0 } }
        ]
    }
];

const resultsContent = {
    larc: {
        title: "Métodos de Longa Duração (LARC)",
        desc: "Seu perfil indica forte preferência por praticidade e eficácia a longo prazo, sem depender de memória diária ou semanal. Os métodos LARC (Reversíveis de Longa Duração) são ideais para quem planeja não engravidar nos próximos anos.",
        recs: [
            { title: "🩺 DIU Hormonal (Mirena/Kyleena)", desc: "Oferece eficácia superior a 99%, liberação local e muito baixa de progesterona no útero. Costuma reduzir significativamente o fluxo e as cólicas." },
            { title: "💪 Implante Subdérmico", desc: "Um bastão macio inserido no braço que dura 3 anos. Excelente para quem busca eficácia máxima e comodidade total." }
        ]
    },
    copper_diu: {
        title: "DIU Não Hormonal (Cobre / Prata)",
        desc: "Seu perfil aponta para a preferência de evitar hormônios artificiais e manter o ciclo natural ativo, aliando isso a uma altíssima segurança a longo prazo.",
        recs: [
            { title: "🛡️ DIU de Cobre", desc: "Método 100% livre de hormônios. Tem validade de 5 a 10 anos, não interfere no ciclo menstrual e é reversível a qualquer momento." },
            { title: "🥈 DIU de Prata e Cobre", desc: "Semelhante ao DIU de cobre tradicional, mas a liga de prata ajuda a diminuir o potencial de inchaço e cólicas da menstruação." }
        ]
    },
    oral: {
        title: "Métodos de Curta Duração / Orais",
        desc: "Seu perfil mostra flexibilidade de rotina e o desejo por um controle ativo e imediato sobre o ciclo menstrual, com facilidade para interromper o método.",
        recs: [
            { title: "💊 Pílula Anticoncepcional", desc: "Grande controle do ciclo menstrual e redução de acne e cólicas. Requer disciplina diária rígida para tomar no mesmo horário." },
            { title: "💍 Anel Vaginal ou Adesivo", desc: "Oferecem a mesma eficácia da pílula, mas com menor frequência de administração (semanal ou mensal), reduzindo a preocupação diária." }
        ]
    },
    barrier: {
        title: "Métodos de Barreira e Dupla Proteção",
        desc: "Você busca simplicidade, flexibilidade absoluta de interrupção ou está planejando engravidar em breve. Adicionalmente, seu perfil reforça a necessidade de proteção contra infecções.",
        recs: [
            { title: "🎈 Preservativo Masculino/Feminino", desc: "Essencial para evitar Infecções Sexualmente Transmissíveis (ISTs). Deve ser combinado com outros métodos para máxima proteção." },
            { title: "🛡️ Diafragma de Silicone", desc: "Barreira física que bloqueia a entrada dos espermatozoides. Usado somente na hora da relação, livre de hormônios." }
        ]
    }
};

let currentQuestionIndex = 0;
let userScores = {
    larc: 0,
    copper_diu: 0,
    oral: 0,
    barrier: 0,
    mirena: 0
};

// Initialize tools logic
const initContraceptiveTools = () => {
    injectToolStyles();

    // --- QUIZ LOGIC ---
    const startCard = document.getElementById('quiz-start-card');
    const questionCard = document.getElementById('quiz-question-card');
    const resultCard = document.getElementById('quiz-result-card');
    
    const startBtn = document.getElementById('quiz-start-btn');
    const nextQuestionTitle = document.getElementById('quiz-q-title');
    const optionsContainer = document.getElementById('quiz-q-options');
    
    if (startBtn && startCard && questionCard && resultCard) {
        startBtn.addEventListener('click', () => {
            startCard.style.display = 'none';
            questionCard.style.display = 'block';
            currentQuestionIndex = 0;
            userScores = { larc: 0, copper_diu: 0, oral: 0, barrier: 0, mirena: 0 };
            renderQuestion();
        });
    }

    const renderQuestion = () => {
        if (currentQuestionIndex >= quizQuestions.length) {
            showResults();
            return;
        }

        const q = quizQuestions[currentQuestionIndex];
        nextQuestionTitle.textContent = q.title;
        optionsContainer.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const letter = String.fromCharCode(65 + idx); // A, B, C...
            const optionBtn = document.createElement('div');
            optionBtn.className = 'quiz-option';
            optionBtn.innerHTML = `
                <div class="quiz-option-letter">${letter}</div>
                <div class="quiz-option-text">${opt.text}</div>
            `;
            
            optionBtn.addEventListener('click', () => {
                // Record scores
                for (const [key, val] of Object.entries(opt.score)) {
                    if (userScores.hasOwnProperty(key)) {
                        userScores[key] += val;
                    }
                }
                
                // Advance
                currentQuestionIndex++;
                renderQuestion();
            });
            optionsContainer.appendChild(optionBtn);
        });
    };

    const showResults = () => {
        questionCard.style.display = 'none';
        resultCard.style.display = 'block';

        // Resolve highest score
        // We compare: larc, copper_diu, oral, barrier
        // Wait, 'mirena' score contributes to both 'larc' and itself. Let's merge mirena score into larc for general routing
        const finalScores = {
            larc: userScores.larc + (userScores.mirena / 2),
            copper_diu: userScores.copper_diu,
            oral: userScores.oral,
            barrier: userScores.barrier
        };

        let bestMatch = 'larc';
        let highest = -1;
        for (const [key, val] of Object.entries(finalScores)) {
            if (val > highest) {
                highest = val;
                bestMatch = key;
            }
        }

        // Special override: If non-hormonal is strongly favored
        if (userScores.copper_diu > finalScores.larc && userScores.copper_diu > userScores.barrier) {
            bestMatch = 'copper_diu';
        }

        const res = resultsContent[bestMatch];
        document.getElementById('res-quiz-title').textContent = res.title;
        document.getElementById('res-quiz-desc').textContent = res.desc;

        // Recommendations
        const recContainer = document.getElementById('res-quiz-recs');
        recContainer.innerHTML = '';
        res.recs.forEach(rec => {
            const card = document.createElement('div');
            card.className = 'rec-card';
            card.innerHTML = `
                <h4 class="rec-card-title">${rec.title}</h4>
                <p class="rec-card-desc">${rec.desc}</p>
            `;
            recContainer.appendChild(card);
        });

        // Setup reset button
        const resetBtn = document.getElementById('quiz-reset-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                resultCard.style.display = 'none';
                startCard.style.display = 'block';
            });
        }
    };


    // --- COMPARATOR TABLE FILTERS ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const tableRows = document.querySelectorAll('.comparison-table tbody tr');

    if (filterButtons.length > 0 && tableRows.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Toggle active class
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                tableRows.forEach(row => {
                    const rowType = row.getAttribute('data-type'); // hormonal or non-hormonal
                    const rowLarc = row.getAttribute('data-larc') === 'true'; // boolean
                    
                    let show = false;

                    if (filterValue === 'all') {
                        show = true;
                    } else if (filterValue === 'hormonal' && rowType === 'hormonal') {
                        show = true;
                    } else if (filterValue === 'non-hormonal' && rowType === 'non-hormonal') {
                        show = true;
                    } else if (filterValue === 'larc' && rowLarc) {
                        show = true;
                    }

                    if (show) {
                        row.style.display = '';
                        row.style.opacity = '1';
                    } else {
                        row.style.display = 'none';
                        row.style.opacity = '0';
                    }
                });
            });
        });
    }
};

// Run setup
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContraceptiveTools);
} else {
    initContraceptiveTools();
}
