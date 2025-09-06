// Funciones de utilidad y mejoras de UX
class UIManager {
    constructor() {
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.contadorArticulos = document.getElementById('contador-articulos');
        this.noArticles = document.getElementById('no-articles');
        this.lista = document.getElementById('lista');
        this.init();
    }

    init() {
        this.hideLoading();
        this.addAnimations();
        this.setupScrollEffects();
    }

    showLoading() {
        this.loadingOverlay.style.display = 'flex';
    }

    hideLoading() {
        this.loadingOverlay.style.display = 'none';
    }

    updateArticleCount(count) {
        this.contadorArticulos.textContent = `${count} artículo${count !== 1 ? 's' : ''}`;
        
        if (count === 0) {
            this.noArticles.style.display = 'block';
            this.lista.style.display = 'none';
        } else {
            this.noArticles.style.display = 'none';
            this.lista.style.display = 'block';
        }
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        `;

        // Agregar estilos dinámicos
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : '#f56565'};
            color: white;
            padding: 15px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1001;
            animation: slideInRight 0.5s ease;
            cursor: pointer;
        `;

        document.body.appendChild(notification);

        // Auto-remove después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => document.body.removeChild(notification), 500);
        }, 3000);

        // Remove al hacer click
        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => document.body.removeChild(notification), 500);
        });
    }

    addAnimations() {
        // Agregar estilos de animación para notificaciones
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    setupScrollEffects() {
        const cards = document.querySelectorAll('.card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }

    animateNewArticle(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(-20px)';
        element.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    }

    confirmDelete(callback) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; justify-content: center;
            align-items: center; z-index: 1002; backdrop-filter: blur(5px);
        `;

        const modal = document.createElement('div');
        modal.style.cssText = `
            background: white; padding: 30px; border-radius: 12px; text-align: center;
            max-width: 400px; margin: 20px; box-shadow: 0 25px 50px rgba(0,0,0,0.3);
            animation: modalAppear 0.3s ease;
        `;

        modal.innerHTML = `
            <i class="fas fa-exclamation-triangle" style="color: #f56565; font-size: 3rem; margin-bottom: 20px;"></i>
            <h3 style="margin-bottom: 15px; color: #2d3748;">¿Estás seguro?</h3>
            <p style="color: #718096; margin-bottom: 25px;">Esta acción no se puede deshacer</p>
            <button class="btn btn-danger" id="confirmBtn" style="margin-right: 10px;">
                <i class="fas fa-trash"></i> Eliminar
            </button>
            <button class="btn" id="cancelBtn" style="background: #e2e8f0; color: #2d3748;">
                <i class="fas fa-times"></i> Cancelar
            </button>
        `;

        // Agregar animación del modal
        const modalStyle = document.createElement('style');
        modalStyle.textContent = `
            @keyframes modalAppear {
                from { opacity: 0; transform: scale(0.8); }
                to { opacity: 1; transform: scale(1); }
            }
        `;
        document.head.appendChild(modalStyle);

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        document.getElementById('confirmBtn').addEventListener('click', () => {
            document.body.removeChild(overlay);
            document.head.removeChild(modalStyle);
            callback();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            document.body.removeChild(overlay);
            document.head.removeChild(modalStyle);
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                document.body.removeChild(overlay);
                document.head.removeChild(modalStyle);
            }
        });
    }
}

// Inicializar el manager de UI
const uiManager = new UIManager();

// Hacer disponible globalmente
window.uiManager = uiManager;

