// DOM Elements
const loginPage = document.getElementById('login-page');
const hubPage = document.getElementById('hub-page');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const cards = document.querySelectorAll('.card');

// Check if user is already logged in
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showHubPage();
    }
}

// Show login page
function showLoginPage() {
    loginPage.classList.add('active');
    hubPage.classList.remove('active');
    localStorage.removeItem('isLoggedIn');
}

// Show hub page
function showHubPage() {
    hubPage.classList.add('active');
    loginPage.classList.remove('active');
    localStorage.setItem('isLoggedIn', 'true');
}

// Handle login form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple validation (you can replace this with actual authentication)
    if (username && password) {
        // Simulate login process
        const loginBtn = document.querySelector('.login-btn');
        const originalText = loginBtn.innerHTML;
        
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...';
        loginBtn.disabled = true;
        
        setTimeout(() => {
            showHubPage();
            loginBtn.innerHTML = originalText;
            loginBtn.disabled = false;
            loginForm.reset();
        }, 1500);
    } else {
        alert('Por favor, preencha todos os campos.');
    }
});

// Handle logout
logoutBtn.addEventListener('click', function() {
    showLoginPage();
});

// Handle card clicks
cards.forEach(card => {
    card.addEventListener('click', function() {
        const section = this.getAttribute('data-section');
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // You can add navigation logic here
        console.log(`Navegando para: ${section}`);
        
        // Example: Show an alert with the section name
        const sectionNames = {
            'compras': 'Compras',
            'producao': 'Produção',
            'comercial': 'Comercial',
            'custos': 'Custos'
        };
        
        alert(`Acessando ${sectionNames[section]} - Esta funcionalidade pode ser expandida para navegar para dashboards específicos.`);
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && hubPage.classList.contains('active')) {
        showLoginPage();
    }
});

// Add smooth transitions
function addTransitionEffects() {
    const style = document.createElement('style');
    style.textContent = `
        .page {
            transition: opacity 0.3s ease-in-out;
        }
        
        .card {
            transition: all 0.3s ease;
        }
        
        .login-btn, .logout-btn {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize the application
function init() {
    addTransitionEffects();
    checkAuthStatus();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects for cards
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add focus styles for accessibility
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});
