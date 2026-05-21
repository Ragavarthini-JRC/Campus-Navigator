// ========================================
// CAMPUS NAVIGATOR - Global JavaScript
// ========================================

// ========== LIVE CLOCK & DATE ==========
function updateClock() {
    const now = new Date();
    const options = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const clockElement = document.getElementById('datetime');
    if (clockElement) {
        clockElement.innerHTML = now.toLocaleDateString('en-US', options);
    }
}

// Initialize clock
if (document.getElementById('datetime')) {
    updateClock();
    setInterval(updateClock, 1000);
}

// ========== DARK MODE ==========
function toggleDarkMode() {
    document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', document.body.classList.contains('dark'));
}

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark');
}

// ========== PUSH NOTIFICATIONS ==========
function sendTestNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('CAMPUS NAVIGATOR', {
            body: 'AI Zone is less crowded now! 🎉',
            icon: 'https://via.placeholder.com/64',
            badge: '🔔'
        });
    } else if ('Notification' in window && Notification.permission !== 'denied') {
        Notification.requestPermission().then(perm => {
            if (perm === 'granted') {
                new Notification('CAMPUS NAVIGATOR', {
                    body: 'Notifications enabled! You will get live updates.'
                });
            }
        });
    } else {
        console.log('Notifications not supported or denied');
    }
}

// ========== MULTI-LANGUAGE SUPPORT ==========
const translations = {
    en: {
        welcome: "Welcome to CAMPUS NAVIGATOR",
        crowd: "Live Campus Crowd Status",
        low: "Low",
        medium: "Medium",
        high: "High",
        search: "Search destination...",
        routes: "Routes Taken",
        saved: "Saved Places",
        feedbacks: "Feedbacks"
    },
    ta: {
        welcome: "கேம்பஸ் நேவிகேட்டருக்கு வரவேற்கிறோம்",
        crowd: "நேரலை கூட்ட நிலை",
        low: "குறைவு",
        medium: "மிதமான",
        high: "அதிகம்",
        search: "இடத்தைத் தேடுக...",
        routes: "பயணித்த பாதைகள்",
        saved: "சேமித்த இடங்கள்",
        feedbacks: "கருத்துகள்"
    },
    hi: {
        welcome: "कैंपस नेविगेटर में आपका स्वागत है",
        crowd: "लाइव भीड़ स्थिति",
        low: "कम",
        medium: "मध्यम",
        high: "अधिक",
        search: "गंतव्य खोजें...",
        routes: "लिए गए रास्ते",
        saved: "सहेजे गए स्थान",
        feedbacks: "प्रतिक्रियाएँ"
    }
};

function changeLanguage() {
    const langSelect = document.getElementById('langSelect');
    if (!langSelect) return;
    
    const lang = langSelect.value;
    const t = translations[lang];
    
    if (t) {
        const welcomeMsg = document.getElementById('welcomeMsg');
        const crowdText = document.getElementById('crowdText');
        const searchInput = document.getElementById('searchInput');
        
        if (welcomeMsg) welcomeMsg.innerText = t.welcome;
        if (crowdText) crowdText.innerText = t.crowd;
        if (searchInput) searchInput.placeholder = t.search;
        
        // Update stat labels
        const statLabels = document.querySelectorAll('.stat-label');
        if (statLabels.length >= 3) {
            if (statLabels[0]) statLabels[0].innerText = t.routes;
            if (statLabels[1]) statLabels[1].innerText = t.saved;
            if (statLabels[2]) statLabels[2].innerText = t.feedbacks;
        }
    }
    
    localStorage.setItem('language', lang);
}

// Load saved language
const savedLang = localStorage.getItem('language');
if (savedLang) {
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.value = savedLang;
        changeLanguage();
    }
}

// ========== SHARE ROUTE ==========
function shareCurrentRoute() {
    const routeText = `📍 CAMPUS NAVIGATOR 📍\n\nSmart Campus Navigation System\n\nFeatures:\n• AI-powered routing\n• Real-time crowd updates\n• Multi-language support\n• Dark mode\n• Emergency assistance\n\nDownload CAMPUS NAVIGATOR for smart campus navigation!`;
    
    navigator.clipboard.writeText(routeText);
    alert('✅ App info copied to clipboard!\n\nShare with friends to spread the word!');
}

// ========== USER PROFILE ==========
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

function updateAuthUI() {
    const authBtn = document.getElementById('authBtnText');
    const profileName = document.getElementById('profileName');
    if (authBtn) {
        if (currentUser) {
            authBtn.innerHTML = `<i class="fas fa-user-check"></i> ${currentUser.name.split(' ')[0]}`;
        } else {
            authBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
        }
    }
    if (profileName) {
        profileName.innerText = currentUser ? currentUser.name.split(' ')[0] : 'Guest';
    }
}

function openAuthModal() {
    if (currentUser) {
        if (confirm('Do you want to logout?')) {
            localStorage.removeItem('currentUser');
            currentUser = null;
            updateAuthUI();
            alert('Logged out successfully!');
        }
    } else {
        const modal = document.getElementById('authModal');
        if (modal) modal.classList.add('active');
    }
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.remove('active');
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const tabs = document.querySelectorAll('.auth-tab');
    
    if (tabs) tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        if (loginForm) loginForm.style.display = 'flex';
        if (signupForm) signupForm.style.display = 'none';
        if (tabs[0]) tabs[0].classList.add('active');
    } else {
        if (loginForm) loginForm.style.display = 'none';
        if (signupForm) signupForm.style.display = 'flex';
        if (tabs[1]) tabs[1].classList.add('active');
    }
}

function signupUser() {
    const name = document.getElementById('signupName');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    
    if (!name || !email || !password) return;
    
    if (!name.value || !email.value || !password.value) {
        alert('Please fill all fields');
        return;
    }
    
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email.value)) {
        alert('User already exists! Please login.');
        return;
    }
    
    const newUser = { name: name.value, email: email.value, password: password.value };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify({ name: name.value, email: email.value }));
    currentUser = { name: name.value, email: email.value };
    updateAuthUI();
    closeAuthModal();
    alert(`Welcome ${name.value}! You have successfully signed up.`);
}

function loginUser() {
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    
    if (!email || !password) return;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email.value && u.password === password.value);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
        currentUser = { name: user.name, email: user.email };
        updateAuthUI();
        closeAuthModal();
        alert(`Welcome back ${user.name}!`);
    } else {
        alert('Invalid email or password!');
    }
}

// Close modal on outside click
document.addEventListener('click', function(e) {
    const modal = document.getElementById('authModal');
    if (e.target === modal) closeAuthModal();
});

// Initialize profile
updateAuthUI();

// ========== ROUTE HISTORY ==========
function saveToHistory(destination, from) {
    let history = JSON.parse(localStorage.getItem('routeHistory') || '[]');
    history.unshift({ destination: destination, date: new Date().toLocaleString(), from: from || 'Current Location' });
    history = history.slice(0, 20);
    localStorage.setItem('routeHistory', JSON.stringify(history));
    
    let visits = JSON.parse(localStorage.getItem('visitStats') || '{}');
    visits[destination] = (visits[destination] || 0) + 1;
    localStorage.setItem('visitStats', JSON.stringify(visits));
}

// ========== LANDMARKS DATABASE ==========
const landmarks = {
    "MFC Coffee": "☕ MFC Coffee point on your right! Great for a quick coffee break.",
    "Library": "📚 You're passing the Library! Open 8 AM - 8 PM.",
    "Restroom": "🚻 Restroom available on this floor.",
    "Canteen": "🍔 Canteen is nearby! Try their special biryani today.",
    "Medical Room": "🏥 Medical room nearby for any emergencies.",
    "AI Zone": "🤖 Welcome to AI Zone! The future of technology.",
    "SILICON Zone": "💻 SILICON Zone - Hardware innovation hub.",
    "CODING Zone": "⚡ CODING Zone - Where code comes to life.",
    "APPLE Zone": "🍎 APPLE Zone - iOS development center."
};

function getLandmarkAlert(location) {
    return landmarks[location] || null;
}

// ========== CROWD INDICATOR (Dynamic Updates) ==========
function updateCrowdStatus() {
    const crowdMessages = [
        '📊 Canteen: 🟡 Medium | Library: 🟢 Low | AI Zone: 🔴 High',
        '📊 Parking: 🟢 Low | Cafe: 🟡 Medium | Seminar Hall: 🟡 Medium',
        '📊 Exam Cell: 🟢 Low | Workshop: 🟢 Low | Library: 🟡 Medium',
        '📊 AI Zone: 🔴 High | SILICON Zone: 🟡 Medium | CODING Zone: 🟢 Low'
    ];
    
    const crowdMessageElement = document.getElementById('crowdMessage');
    if (crowdMessageElement) {
        setInterval(() => {
            const randomMsg = crowdMessages[Math.floor(Math.random() * crowdMessages.length)];
            crowdMessageElement.innerHTML = randomMsg;
        }, 10000);
    }
}

// Initialize crowd indicator
updateCrowdStatus();

// ========== SEARCH AUTOCOMPLETE ==========
const locationsList = [
    "AI Zone", "SILICON Zone", "CODING Zone", "APPLE Zone",
    "Library", "Exam Cell", "Seminar Hall", "Dean Office",
    "Cafe Dimora", "Renu's Canteen", "MFC Coffee",
    "Mechanical Workshop", "Medical Hospital", "HOD Room",
    "Classroom 401", "Classroom 501", "CS Lab", "CSE Lab"
];

function initAutocomplete(searchInputId, autocompleteListId) {
    const searchInput = document.getElementById(searchInputId);
    const autoList = document.getElementById(autocompleteListId);
    
    if (!searchInput || !autoList) return;
    
    searchInput.addEventListener('input', function() {
        const val = this.value.toLowerCase();
        if (val.length < 1) {
            autoList.style.display = 'none';
            return;
        }
        const matches = locationsList.filter(l => l.toLowerCase().includes(val));
        if (matches.length) {
            autoList.innerHTML = matches.map(m => 
                `<div style="padding: 10px; cursor: pointer; border-bottom: 1px solid var(--border);" 
                      onclick="selectLocationFromAutocomplete('${m}')">${m}</div>`
            ).join('');
            autoList.style.display = 'block';
        } else {
            autoList.style.display = 'none';
        }
    });
}

function selectLocationFromAutocomplete(location) {
    const searchInput = document.getElementById('searchInput');
    const autoList = document.getElementById('autocompleteList');
    if (searchInput) searchInput.value = location;
    if (autoList) autoList.style.display = 'none';
    
    // Call navigate function if exists
    if (typeof navigateTo === 'function') {
        navigateTo(location);
    }
}

// ========== VOICE OUTPUT ==========
let voiceEnabled = true;

function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    const voiceBtn = document.querySelector('.voice-btn');
    if (voiceBtn) {
        voiceBtn.innerHTML = voiceEnabled ? 
            '<i class="fas fa-volume-up"></i> Voice: ON' : 
            '<i class="fas fa-volume-mute"></i> Voice: OFF';
    }
}

function speak(text) {
    if (voiceEnabled && 'speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(speech);
    }
}

// Request notification permission on load
if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
    setTimeout(() => {
        Notification.requestPermission();
    }, 2000);
}