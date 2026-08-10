/**
 * Marias Store - Interactive Fertility & Cycle Calculator
 * Computes ovulation, next period, and fertile window with elegant visualization.
 */

// Inject CSS for the calculator dynamically
const injectCalculatorStyles = () => {
    if (document.getElementById('calculator-styles')) return;

    const style = document.createElement('style');
    style.id = 'calculator-styles';
    style.textContent = `
        .calculator-card {
            background: linear-gradient(135deg, rgba(255, 240, 243, 0.7) 0%, rgba(255, 243, 224, 0.7) 100%);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius-lg);
            padding: 2.5rem;
            margin: 3rem 0;
            box-shadow: var(--shadow-medium);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
        }
        
        .calculator-title {
            font-family: var(--font-family-heading);
            color: var(--color-primary-dark);
            font-size: 1.8rem;
            margin-bottom: 0.5rem;
            text-align: center;
            font-weight: 700;
        }

        .calculator-desc {
            font-size: 0.95rem;
            color: var(--color-text-light);
            text-align: center;
            margin-bottom: 2rem;
        }

        .calculator-form {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            max-width: 600px;
            margin: 0 auto;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .form-group label {
            font-weight: 600;
            font-size: 0.9rem;
            color: var(--color-text);
        }

        .form-group input {
            padding: 0.8rem 1rem;
            border-radius: var(--border-radius-sm);
            border: 1px solid var(--color-border);
            font-family: var(--font-family-body);
            font-size: 1rem;
            background: var(--color-white);
            color: var(--color-text);
            box-shadow: var(--shadow-inset);
            transition: all var(--transition-fast);
        }

        .form-group input:focus {
            outline: none;
            border-color: var(--color-primary);
            box-shadow: 0 0 0 3px rgba(216, 27, 96, 0.15);
        }

        .calculator-submit-container {
            grid-column: span 2;
            display: flex;
            justify-content: center;
            margin-top: 1rem;
        }

        /* Results Panel */
        .calculator-results {
            margin-top: 2.5rem;
            padding-top: 2rem;
            border-top: 2px dashed rgba(216, 27, 96, 0.15);
            display: none;
            animation: fadeIn 0.6s ease-out forwards;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .results-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            margin-bottom: 2.5rem;
        }

        .result-item {
            background: var(--color-white);
            padding: 1.5rem;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--color-border);
            text-align: center;
            box-shadow: var(--shadow-soft);
            transition: transform var(--transition-normal);
        }

        .result-item:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-medium);
        }

        .result-item-title {
            font-size: 0.85rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--color-text-light);
            margin-bottom: 0.5rem;
        }

        .result-item-value {
            font-size: 1.35rem;
            font-weight: 700;
            color: var(--color-primary-dark);
        }

        .result-item-value.highlight {
            color: var(--color-secondary);
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        /* Timeline Representation */
        .timeline-container {
            width: 100%;
            margin-top: 2rem;
        }

        .timeline-title {
            font-weight: 600;
            font-size: 1.1rem;
            color: var(--color-text);
            margin-bottom: 1.5rem;
            text-align: center;
        }

        .timeline-bar {
            display: flex;
            height: 24px;
            border-radius: var(--border-radius-pill);
            overflow: hidden;
            box-shadow: var(--shadow-inset);
            border: 1px solid var(--color-border);
            margin-bottom: 1rem;
        }

        .timeline-segment {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-white);
            font-size: 0.7rem;
            font-weight: 600;
            text-shadow: 0 1px 2px rgba(0,0,0,0.2);
            transition: all var(--transition-normal);
        }

        .segment-menstruation {
            background: linear-gradient(90deg, #EF5350, #E53935);
        }

        .segment-follicular {
            background: linear-gradient(90deg, #FFA726, #FF9800);
        }

        .segment-fertile {
            background: linear-gradient(90deg, #26A69A, #00897B);
            box-shadow: 0 0 12px rgba(0, 189, 165, 0.4);
        }

        .segment-luteal {
            background: linear-gradient(90deg, #AB47BC, #8E24AA);
        }

        .timeline-legend {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            flex-wrap: wrap;
            margin-top: 1rem;
        }

        .legend-item {
            display: flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.85rem;
            color: var(--color-text-light);
        }

        .legend-color {
            width: 12px;
            height: 12px;
            border-radius: 3px;
        }

        @media (max-width: 768px) {
            .calculator-form {
                grid-template-columns: 1fr;
            }
            .calculator-submit-container {
                grid-column: span 1;
            }
            .results-grid {
                grid-template-columns: 1fr;
                gap: 1rem;
            }
            .calculator-card {
                padding: 1.5rem;
                margin: 2rem 0;
            }
        }
    `;
    document.head.appendChild(style);
};

// Initialize dynamic behavior
const initCalculator = () => {
    injectCalculatorStyles();

    const form = document.getElementById('fertility-form');
    const resultsPanel = document.getElementById('calc-results');
    
    if (!form || !resultsPanel) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const dateVal = document.getElementById('last-period').value;
        const lengthVal = parseInt(document.getElementById('cycle-length').value);

        if (!dateVal || isNaN(lengthVal)) return;

        const lastPeriod = new Date(dateVal + 'T12:00:00'); // Use noon to avoid timezone shifts
        
        // Math calculation
        // 1. Next period: lastPeriod + lengthVal days
        const nextPeriod = new Date(lastPeriod);
        nextPeriod.setDate(lastPeriod.getDate() + lengthVal);

        // 2. Ovulation: nextPeriod - 14 days
        const ovulation = new Date(nextPeriod);
        ovulation.setDate(nextPeriod.getDate() - 14);

        // 3. Fertile window: ovulation - 3 days to ovulation + 2 days (total 6 days)
        const fertileStart = new Date(ovulation);
        fertileStart.setDate(ovulation.getDate() - 3);

        const fertileEnd = new Date(ovulation);
        fertileEnd.setDate(ovulation.getDate() + 2);

        // Format dates in Pt-BR
        const formatDate = (date) => {
            return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
        };

        const formatDateRange = (start, end) => {
            const startDay = start.getDate();
            const startMonth = start.toLocaleDateString('pt-BR', { month: 'short' });
            const endDay = end.getDate();
            const endMonth = end.toLocaleDateString('pt-BR', { month: 'short' });
            
            return `${startDay} de ${startMonth} a ${endDay} de ${endMonth}`;
        };

        // Inject results values
        document.getElementById('res-next-period').textContent = formatDate(nextPeriod);
        document.getElementById('res-ovulation').textContent = formatDate(ovulation);
        document.getElementById('res-fertile-window').textContent = formatDateRange(fertileStart, fertileEnd);

        // Draw timeline segment widths based on standard calculations
        // Menstruation: ~5 days
        // Follicular phase before fertile window: (lengthVal - 14 - 3) - 5 days
        // Fertile window: 6 days
        // Luteal phase: 14 - 2 (since fertile window includes 2 days post-ovulation) = 12 days
        const mDays = 5;
        const fDays = Math.max(1, lengthVal - 14 - 3 - mDays);
        const fertDays = 6;
        const lDays = lengthVal - (mDays + fDays + fertDays);

        const mPct = (mDays / lengthVal) * 100;
        const fPct = (fDays / lengthVal) * 100;
        const fertPct = (fertDays / lengthVal) * 100;
        const lPct = (lDays / lengthVal) * 100;

        const timelineBar = document.getElementById('timeline-bar');
        timelineBar.innerHTML = `
            <div class="timeline-segment segment-menstruation" style="width: ${mPct}%" title="Menstruação (Aprox. ${mDays} dias)">Fluxo</div>
            <div class="timeline-segment segment-follicular" style="width: ${fPct}%" title="Fase Folicular (Aprox. ${fDays} dias)">Folicular</div>
            <div class="timeline-segment segment-fertile" style="width: ${fertPct}%" title="Período Fértil (Aprox. ${fertDays} dias)">Fértil ✨</div>
            <div class="timeline-segment segment-luteal" style="width: ${lPct}%" title="Fase Lútea (Aprox. ${lDays} dias)">Lútea</div>
        `;

        // Scroll to results smoothly
        resultsPanel.style.display = 'block';
        resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
};

// Run setup
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
} else {
    initCalculator();
}
