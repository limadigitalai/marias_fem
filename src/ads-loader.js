/**
 * Marias Store - Google AdSense Loader & Optimizer
 * Detects the environment (localhost vs. production) and initializes ad units correctly.
 * Provides beautiful placeholder ads in development to maintain visual layout without console errors.
 */

const ADSENSE_CLIENT_ID = 'ca-pub-8164473098759353';

// CSS for simulated ad placeholders in development
const injectPlaceholderStyles = () => {
    if (document.getElementById('ad-placeholder-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'ad-placeholder-styles';
    style.textContent = `
        .simulated-ad-container {
            width: 100%;
            margin: 2rem 0;
            display: flex;
            justify-content: center;
        }
        .simulated-ad {
            width: 100%;
            max-width: 800px;
            min-height: 120px;
            background: linear-gradient(135deg, rgba(216, 27, 96, 0.02) 0%, rgba(255, 138, 101, 0.02) 100%);
            border: 2px dashed rgba(216, 27, 96, 0.15);
            border-radius: 16px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 1.5rem;
            text-align: center;
            position: relative;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            user-select: none;
            box-sizing: border-box;
        }
        .simulated-ad:hover {
            border-color: rgba(216, 27, 96, 0.4);
            background: linear-gradient(135deg, rgba(216, 27, 96, 0.04) 0%, rgba(255, 138, 101, 0.04) 100%);
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -10px rgba(216, 27, 96, 0.1);
        }
        .simulated-ad-badge {
            position: absolute;
            top: 10px;
            right: 12px;
            background: rgba(216, 27, 96, 0.08);
            color: #D81B60;
            font-size: 0.65rem;
            font-weight: 600;
            padding: 2px 8px;
            border-radius: 99px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .simulated-ad-icon {
            font-size: 1.5rem;
            margin-bottom: 0.4rem;
            opacity: 0.7;
            animation: float-ad 3s ease-in-out infinite alternate;
        }
        .simulated-ad-text {
            font-family: 'Outfit', sans-serif;
            font-size: 0.85rem;
            color: #705A62;
            font-weight: 500;
        }
        .simulated-ad-subtext {
            font-family: 'Outfit', sans-serif;
            font-size: 0.7rem;
            color: #a08a92;
            margin-top: 2px;
        }
        @keyframes float-ad {
            0% { transform: translateY(0); }
            100% { transform: translateY(-4px); }
        }
    `;
    document.head.appendChild(style);
};

// Check if running on localhost/127.0.0.1 or direct file access
const isDevelopment = () => {
    const hostname = window.location.hostname;
    return (
        hostname === 'localhost' || 
        hostname === '127.0.0.1' || 
        hostname.startsWith('192.168.') ||
        hostname.endsWith('.local') ||
        window.location.protocol === 'file:'
    );
};

// Initialize AdSense on all matching slots
export const initAds = () => {
    const adSlots = document.querySelectorAll('.ad-slot');
    
    if (adSlots.length === 0) return;

    if (isDevelopment()) {
        injectPlaceholderStyles();
        
        adSlots.forEach((slot, index) => {
            // Check if slot already has content to avoid double render
            if (slot.innerHTML.trim() !== '') return;

            const slotId = slot.getAttribute('data-ad-slot') || 'auto';
            
            slot.className = 'ad-slot simulated-ad-container';
            slot.innerHTML = `
                <div class="simulated-ad">
                    <span class="simulated-ad-badge">AdSense Dev Mode</span>
                    <div class="simulated-ad-icon">✨</div>
                    <div class="simulated-ad-text">Espaço Publicitário de Teste</div>
                    <div class="simulated-ad-subtext">ID do Cliente: ${ADSENSE_CLIENT_ID} | Bloco: ${slotId}</div>
                </div>
            `;
        });
        
        console.log(`[AdSense Dev] Simulado ${adSlots.length} blocos de anúncio localmente.`);
    } else {
        // Production Mode - Load official AdSense tags and trigger pushes
        adSlots.forEach(slot => {
            if (slot.innerHTML.trim() !== '') return;
            
            const slotId = slot.getAttribute('data-ad-slot');
            
            // Create responsive tag
            const ins = document.createElement('ins');
            ins.className = 'adsbygoogle';
            ins.style.display = 'block';
            ins.setAttribute('data-ad-client', ADSENSE_CLIENT_ID);
            
            if (slotId) {
                ins.setAttribute('data-ad-slot', slotId);
            } else {
                // If no specific slot ID is set, use auto/responsive configuration
                ins.setAttribute('data-ad-format', 'auto');
                ins.setAttribute('data-full-width-responsive', 'true');
            }
            
            slot.appendChild(ins);
            
            // Push call to trigger Google AdSense rendering
            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (e) {
                console.error('[AdSense Error] Erro ao carregar anúncio:', e);
            }
        });
        
        console.log(`[AdSense Prod] Inicializado ${adSlots.length} blocos de anúncio em produção.`);
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAds);
} else {
    initAds();
}
