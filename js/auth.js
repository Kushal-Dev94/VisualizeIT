// Google OAuth Configuration
const GOOGLE_CLIENT_ID = '756810716673-4g5c6dia2ugevnbvmtckt3crpmq659mt.apps.googleusercontent.com'; // Replace with actual client ID

// User state management
let currentUser = null;
let isGuestMode = false;

// Initialize Google OAuth
function initializeGoogleAuth() {
    gapi.load('auth2', function() {
        gapi.auth2.init({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'profile email'
        }).then(function() {
            console.log('Google Auth initialized');
        }).catch(function(error) {
            console.error('Google Auth initialization failed:', error);
        });
    });
}

// Google Sign In
async function signInWithGoogle() {
    try {
        // Check if gapi is loaded
        if (typeof gapi === 'undefined') {
            showToast('Google API not loaded. Please refresh the page.', 'error');
            return;
        }

        const authInstance = gapi.auth2.getAuthInstance();
        if (!authInstance) {
            showToast('Google Auth not initialized. Please refresh the page.', 'error');
            return;
        }

        const user = await authInstance.signIn();
        
        const profile = user.getBasicProfile();
        currentUser = {
            id: profile.getId(),
            name: profile.getName(),
            email: profile.getEmail(),
            picture: profile.getImageUrl(),
            isGoogleUser: true
        };
        
        // Save user data to localStorage
        localStorage.setItem('visualizeit_user', JSON.stringify(currentUser));
        localStorage.setItem('visualizeit_guest_mode', 'false');
        
        updateAuthUI();
        showToast('Successfully signed in!', 'success');
        
        // Redirect to dashboard or current page
        if (window.location.pathname.includes('dashboard')) {
            loadDashboard();
        }
        
    } catch (error) {
        console.error('Sign in error:', error);
        if (error.error === 'popup_closed_by_user') {
            showToast('Sign in cancelled', 'info');
        } else if (error.error === 'access_denied') {
            showToast('Access denied. Please try again.', 'error');
        } else {
            showToast('Sign in failed. Please check your OAuth settings.', 'error');
        }
    }
}

// Guest Mode
function enableGuestMode() {
    currentUser = {
        id: 'guest_' + Date.now(),
        name: 'Guest User',
        email: 'guest@visualizeit.com',
        picture: 'https://via.placeholder.com/40x40/6366f1/ffffff?text=G',
        isGoogleUser: false
    };
    
    isGuestMode = true;
    localStorage.setItem('visualizeit_user', JSON.stringify(currentUser));
    localStorage.setItem('visualizeit_guest_mode', 'true');
    
    updateAuthUI();
    showToast('Guest mode enabled!', 'info');
}

// Sign Out
function signOut() {
    if (currentUser && currentUser.isGoogleUser) {
        const authInstance = gapi.auth2.getAuthInstance();
        authInstance.signOut();
    }
    
    currentUser = null;
    isGuestMode = false;
    localStorage.removeItem('visualizeit_user');
    localStorage.removeItem('visualizeit_guest_mode');
    
    updateAuthUI();
    showToast('Signed out successfully', 'info');
}

// Update authentication UI
function updateAuthUI() {
    const guestBtn = document.getElementById('guestModeBtn');
    const googleBtn = document.getElementById('googleSignInBtn');
    const dashboardBtn = document.getElementById('dashboardBtn');
    const signOutBtn = document.getElementById('signOutBtn');
    const userProfile = document.getElementById('userProfile');
    const userAvatar = document.getElementById('userAvatar');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        // User is signed in
        guestBtn.style.display = 'none';
        googleBtn.style.display = 'none';
        dashboardBtn.style.display = 'block';
        signOutBtn.style.display = 'block';
        userProfile.style.display = 'flex';
        
        // Update user profile
        if (userAvatar && currentUser.picture) {
            userAvatar.src = currentUser.picture;
        }
        if (userName) {
            userName.textContent = currentUser.name || 'User';
        }
        
        // Update dashboard button text for guests
        if (isGuestMode) {
            dashboardBtn.textContent = 'Guest Dashboard';
        } else {
            dashboardBtn.textContent = 'Dashboard';
        }
    } else {
        // No user signed in
        guestBtn.style.display = 'block';
        googleBtn.style.display = 'block';
        dashboardBtn.style.display = 'none';
        signOutBtn.style.display = 'none';
        userProfile.style.display = 'none';
    }
}

// Load user from localStorage on page load
function loadUserFromStorage() {
    const savedUser = localStorage.getItem('visualizeit_user');
    const isGuest = localStorage.getItem('visualizeit_guest_mode') === 'true';
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isGuestMode = isGuest;
        updateAuthUI();
    }
}

// Check if user is authenticated
function isAuthenticated() {
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Save simulation (for logged-in users only)
function saveSimulation(subject, topic, simulationData) {
    if (!isAuthenticated()) {
        showToast('Please sign in to save simulations', 'error');
        return false;
    }
    
    const savedSimulations = JSON.parse(localStorage.getItem('visualizeit_saved_simulations') || '[]');
    const simulation = {
        id: Date.now(),
        subject,
        topic,
        simulationData,
        savedAt: new Date().toISOString(),
        userId: currentUser.id
    };
    
    // Check if already saved
    const existingIndex = savedSimulations.findIndex(s => 
        s.subject === subject && s.topic === topic && s.userId === currentUser.id
    );
    
    if (existingIndex >= 0) {
        savedSimulations[existingIndex] = simulation;
    } else {
        savedSimulations.push(simulation);
    }
    
    localStorage.setItem('visualizeit_saved_simulations', JSON.stringify(savedSimulations));
    showToast('Simulation saved successfully!', 'success');
    return true;
}

// Get saved simulations for current user
function getSavedSimulations() {
    if (!isAuthenticated()) return [];
    
    const savedSimulations = JSON.parse(localStorage.getItem('visualizeit_saved_simulations') || '[]');
    return savedSimulations.filter(s => s.userId === currentUser.id);
}

// Save quiz result
function saveQuizResult(subject, topic, score, totalQuestions, answers) {
    const quizResults = JSON.parse(localStorage.getItem('visualizeit_quiz_results') || '[]');
    const result = {
        id: Date.now(),
        subject,
        topic,
        score,
        totalQuestions,
        percentage: Math.round((score / totalQuestions) * 100),
        answers,
        completedAt: new Date().toISOString(),
        userId: currentUser ? currentUser.id : 'guest_' + Date.now()
    };
    
    quizResults.push(result);
    localStorage.setItem('visualizeit_quiz_results', JSON.stringify(quizResults));
    
    return result;
}

// Get quiz results for current user
function getQuizResults() {
    const quizResults = JSON.parse(localStorage.getItem('visualizeit_quiz_results') || '[]');
    if (currentUser) {
        return quizResults.filter(r => r.userId === currentUser.id);
    }
    return quizResults;
}

// Toast notification system
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="flex items-center">
            <span class="mr-2">${getToastIcon(type)}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function getToastIcon(type) {
    switch (type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'info': return 'ℹ️';
        default: return 'ℹ️';
    }
}

// Initialize authentication when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadUserFromStorage();
    
    // Add event listeners
    document.getElementById('googleSignInBtn').addEventListener('click', signInWithGoogle);
    document.getElementById('guestModeBtn').addEventListener('click', enableGuestMode);
    document.getElementById('signOutBtn').addEventListener('click', signOut);
    document.getElementById('dashboardBtn').addEventListener('click', () => {
        window.location.href = 'dashboard.html';
    });
});

// Load Google API script
function loadGoogleAPI() {
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = initializeGoogleAuth;
    script.onerror = function() {
        console.error('Failed to load Google API');
        showToast('Failed to load Google authentication. Please refresh the page.', 'error');
    };
    document.head.appendChild(script);
}

// Load Google API when page loads
loadGoogleAPI();
