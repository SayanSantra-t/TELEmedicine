// App Data and State
const appData = {
  doctors: [
    {
      name: "Dr. Rajesh Kumar",
      specialty: "General Medicine",
      languages: ["Hindi", "Punjabi", "English"],
      availability: "online",
      waitTime: "15 mins",
      rating: 4.8
    },
    {
      name: "Dr. Simranjeet Kaur", 
      specialty: "Pediatrics",
      languages: ["Punjabi", "Hindi", "English"],
      availability: "busy",
      waitTime: "45 mins",
      rating: 4.9
    },
    {
      name: "Dr. Amandeep Singh",
      specialty: "Cardiology",
      languages: ["Punjabi", "English"],
      availability: "offline",
      waitTime: "Not available today",
      rating: 4.7
    }
  ],
  pharmacies: [
    {
      name: "Goyal Medical Store",
      address: "Main Market, Nabha",
      distance: "0.5 km",
      phone: "+91-1765-224-XX1",
      medicines: [
        {name: "Paracetamol", availability: "in-stock", price: "₹12"},
        {name: "Amoxicillin", availability: "low-stock", price: "₹45"},
        {name: "Insulin", availability: "out-of-stock", price: "₹280"}
      ]
    },
    {
      name: "Sharma Pharmacy",
      address: "Civil Hospital Road, Nabha", 
      distance: "1.2 km",
      phone: "+91-1765-224-XX2",
      medicines: [
        {name: "Paracetamol", availability: "in-stock", price: "₹10"},
        {name: "Amoxicillin", availability: "in-stock", price: "₹42"},
        {name: "Insulin", availability: "in-stock", price: "₹275"}
      ]
    }
  ],
  patientProfile: {
    name: "Kulwinder Singh",
    age: 45,
    gender: "Male",
    bloodGroup: "B+",
    chronicConditions: ["Diabetes", "Hypertension"],
    allergies: ["Penicillin"],
    emergencyContact: "+91-98XXX-XXXXX"
  },
  healthRecords: [
    {
      date: "2024-08-15",
      type: "Consultation", 
      doctor: "Dr. Rajesh Kumar",
      diagnosis: "Routine Diabetes Check",
      prescription: ["Metformin 500mg", "Glimepiride 1mg"],
      notes: "Blood sugar levels stable"
    },
    {
      date: "2024-07-20",
      type: "Lab Test",
      test: "HbA1c",
      result: "7.2%",
      status: "Needs improvement"
    }
  ],
  languages: {
    hindi: {
      dashboard: "डैशबोर्ड",
      consultation: "डॉक्टर से सलाह",
      symptom_checker: "लक्षण जांच",
      health_records: "स्वास्थ्य रिकॉर्ड",
      medicine_tracker: "दवा खोजक",
      emergency: "आपातकाल",
      book_appointment: "अपॉइंटमेंट बुक करें",
      offline: "ऑफ़लाइन",
      online: "ऑनलाइन"
    },
    punjabi: {
      dashboard: "ਡੈਸ਼ਬੋਰਡ",
      consultation: "ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ",
      symptom_checker: "ਲੱਛਣ ਜਾਂਚ", 
      health_records: "ਸਿਹਤ ਰਿਕਾਰਡ",
      medicine_tracker: "ਦਵਾਈ ਖੋਜੀ",
      emergency: "ਐਮਰਜੈਂਸੀ",
      book_appointment: "ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ",
      offline: "ਆਫਲਾਈਨ",
      online: "ਔਨਲਾਈਨ"
    },
    english: {
      dashboard: "Dashboard", 
      consultation: "Video Consultation",
      symptom_checker: "Symptom Checker",
      health_records: "Health Records",
      medicine_tracker: "Medicine Finder",
      emergency: "Emergency",
      book_appointment: "Book Appointment",
      offline: "Offline",
      online: "Online"
    }
  },
  symptoms: [
    {name: "Fever", risk: "medium", recommendations: "Monitor temperature, rest, consult if persists"},
    {name: "Chest Pain", risk: "high", recommendations: "Seek immediate medical attention"},
    {name: "Headache", risk: "low", recommendations: "Rest, hydration, monitor symptoms"}
  ]
};

// App State
let currentLanguage = 'english';
let currentScreen = 'languageScreen';
let isOnline = Math.random() > 0.5; // Simulate random connectivity
let selectedDoctor = null;
let selectedBodyPart = null;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  updateConnectionStatus();
  setInterval(simulateConnectivity, 30000); // Check connectivity every 30 seconds
  
  // Check if language was previously selected
  const savedLanguage = localStorage.getItem('nabha-sehat-language');
  if (savedLanguage) {
    currentLanguage = savedLanguage;
    showScreen('dashboardScreen');
    translateApp();
  }
}

function setupEventListeners() {
  // Language selection
  document.querySelectorAll('.language-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.dataset.lang;
      selectLanguage(lang);
    });
  });

  // Navigation
  document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const targetScreen = this.dataset.screen + 'Screen';
      showScreen(targetScreen);
    });
  });

  // Service cards
  document.getElementById('consultationCard').addEventListener('click', () => {
    showScreen('consultationScreen');
    loadDoctors();
  });

  document.getElementById('symptomCard').addEventListener('click', () => {
    showScreen('symptomScreen');
  });

  document.getElementById('recordsCard').addEventListener('click', () => {
    showScreen('recordsScreen');
    loadHealthRecords();
  });

  document.getElementById('medicineCard').addEventListener('click', () => {
    showScreen('medicineScreen');
    loadPharmacies();
  });

  // Emergency button
  document.getElementById('emergencyBtn').addEventListener('click', () => {
    showScreen('emergencyScreen');
  });

  // Settings button
  document.getElementById('settingsBtn').addEventListener('click', () => {
    showScreen('settingsScreen');
  });

  // Symptom checker
  document.querySelectorAll('.body-part').forEach(part => {
    part.addEventListener('click', function() {
      selectBodyPart(this.dataset.part);
    });
  });

  document.getElementById('analyzeSymptoms').addEventListener('click', analyzeSymptoms);
  document.getElementById('voiceInputBtn').addEventListener('click', toggleVoiceInput);

  // Medicine search
  document.getElementById('medicineSearch').addEventListener('input', searchMedicines);

  // Records tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const tabName = this.dataset.tab;
      switchTab(tabName);
    });
  });

  // Settings
  document.getElementById('languageSelect').addEventListener('change', function() {
    selectLanguage(this.value);
  });

  document.getElementById('clearOfflineData').addEventListener('click', clearOfflineData);

  // Emergency calls (simulated)
  document.querySelectorAll('.emergency-call-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const number = this.dataset.number;
      makeEmergencyCall(number);
    });
  });
}

function selectLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('nabha-sehat-language', lang);
  
  // Update language selector in settings
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.value = lang;
  }
  
  translateApp();
  
  if (currentScreen === 'languageScreen') {
    showLoadingOverlay('Setting up your healthcare dashboard...');
    
    setTimeout(() => {
      hideLoadingOverlay();
      showScreen('dashboardScreen');
      showToast('Language updated successfully', 'success');
    }, 2000);
  } else {
    showToast('Language updated successfully', 'success');
  }
}

function translateApp() {
  const translations = appData.languages[currentLanguage];
  
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.dataset.translate;
    if (translations[key]) {
      element.textContent = translations[key];
    }
  });
}

function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  // Show target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    currentScreen = screenId;
  }
}

function loadDoctors() {
  const doctorsContainer = document.getElementById('doctorsList');
  doctorsContainer.innerHTML = '';
  
  appData.doctors.forEach(doctor => {
    const doctorCard = createDoctorCard(doctor);
    doctorsContainer.appendChild(doctorCard);
  });
}

function createDoctorCard(doctor) {
  const card = document.createElement('div');
  card.className = 'doctor-card';
  card.innerHTML = `
    <div class="doctor-info">
      <div class="doctor-details">
        <h4>${doctor.name}</h4>
        <p class="doctor-specialty">${doctor.specialty}</p>
      </div>
      <div class="doctor-status">
        <span class="availability-badge ${doctor.availability}">${doctor.availability}</span>
        <p class="wait-time">${doctor.waitTime}</p>
      </div>
    </div>
    <div class="doctor-languages">
      ${doctor.languages.map(lang => `<span class="language-tag">${lang}</span>`).join('')}
    </div>
    <div class="doctor-rating">
      <span class="rating-stars">★★★★★</span>
      <span>${doctor.rating}</span>
    </div>
  `;
  
  card.addEventListener('click', () => {
    selectDoctor(doctor, card);
  });
  
  return card;
}

function selectDoctor(doctor, card) {
  // Remove previous selection
  document.querySelectorAll('.doctor-card').forEach(c => c.classList.remove('selected'));
  
  // Select new doctor
  card.classList.add('selected');
  selectedDoctor = doctor;
  
  // Show booking form
  const bookingSection = document.getElementById('appointmentBooking');
  bookingSection.style.display = 'block';
  bookingSection.scrollIntoView({ behavior: 'smooth' });
  
  // Setup booking button
  const bookBtn = document.getElementById('bookAppointmentBtn');
  bookBtn.onclick = () => bookAppointment(doctor);
}

function bookAppointment(doctor) {
  if (doctor.availability === 'offline') {
    showToast('Doctor is not available today. Please select another doctor.', 'error');
    return;
  }
  
  showLoadingOverlay('Booking your appointment...');
  
  setTimeout(() => {
    hideLoadingOverlay();
    showToast(`Appointment booked with ${doctor.name}`, 'success');
    
    // Simulate appointment confirmation
    const confirmationMsg = doctor.availability === 'busy' 
      ? `You are in queue. Expected wait time: ${doctor.waitTime}`
      : `Your appointment is confirmed. You will be connected in ${doctor.waitTime}`;
    
    setTimeout(() => {
      showToast(confirmationMsg, 'success');
    }, 2000);
  }, 1500);
}

function selectBodyPart(partName) {
  // Remove previous selections
  document.querySelectorAll('.body-part').forEach(part => {
    part.classList.remove('selected');
  });
  
  // Select new part
  const selectedPart = document.querySelector(`[data-part="${partName}"]`);
  if (selectedPart) {
    selectedPart.classList.add('selected');
    selectedBodyPart = partName;
    
    // Auto-fill symptom description based on body part
    const symptomTextarea = document.getElementById('symptomDescription');
    const bodyPartSymptoms = {
      'head': 'Headache, dizziness, or head discomfort',
      'chest': 'Chest pain, breathing difficulty, or heart palpitations', 
      'abdomen': 'Stomach pain, nausea, or digestive issues',
      'left-arm': 'Left arm pain, numbness, or weakness',
      'right-arm': 'Right arm pain, numbness, or weakness',
      'left-leg': 'Left leg pain, swelling, or difficulty walking',
      'right-leg': 'Right leg pain, swelling, or difficulty walking'
    };
    
    if (bodyPartSymptoms[partName]) {
      symptomTextarea.value = bodyPartSymptoms[partName];
    }
  }
}

function analyzeSymptoms() {
  const description = document.getElementById('symptomDescription').value;
  const duration = document.getElementById('symptomDuration').value;
  
  if (!description.trim()) {
    showToast('Please describe your symptoms', 'error');
    return;
  }
  
  showLoadingOverlay('Analyzing your symptoms...');
  
  setTimeout(() => {
    hideLoadingOverlay();
    
    // Simple symptom analysis based on keywords
    let risk = 'low';
    let recommendations = 'Rest, stay hydrated, and monitor your symptoms';
    
    const desc = description.toLowerCase();
    
    if (desc.includes('chest pain') || desc.includes('heart') || desc.includes('breathing')) {
      risk = 'high';
      recommendations = 'Seek immediate medical attention. Call emergency services if severe.';
    } else if (desc.includes('fever') || desc.includes('pain') || desc.includes('severe')) {
      risk = 'medium';
      recommendations = 'Monitor symptoms closely. Consider consulting a doctor if symptoms persist or worsen.';
    }
    
    showSymptomResults(risk, recommendations, description, duration);
  }, 2000);
}

function showSymptomResults(risk, recommendations, symptoms, duration) {
  const resultContainer = document.getElementById('symptomResult');
  
  const riskColors = {
    low: 'risk-low',
    medium: 'risk-medium', 
    high: 'risk-high'
  };
  
  const riskLabels = {
    low: 'Low Risk',
    medium: 'Medium Risk',
    high: 'High Risk - Seek Medical Attention'
  };
  
  resultContainer.innerHTML = `
    <div class="risk-assessment">
      <div class="risk-indicator ${riskColors[risk]}"></div>
      <span class="risk-level">${riskLabels[risk]}</span>
    </div>
    <div class="symptom-summary">
      <h4>Symptom Summary</h4>
      <p><strong>Description:</strong> ${symptoms}</p>
      <p><strong>Duration:</strong> ${duration}</p>
    </div>
    <div class="recommendations">
      <h4>Recommendations</h4>
      <p>${recommendations}</p>
      ${risk === 'high' ? '<button class="btn btn--primary" onclick="showScreen(\'emergencyScreen\')">Get Emergency Help</button>' : ''}
      ${risk !== 'high' ? '<button class="btn btn--outline" onclick="showScreen(\'consultationScreen\'); loadDoctors();">Consult a Doctor</button>' : ''}
    </div>
  `;
  
  resultContainer.style.display = 'block';
  resultContainer.scrollIntoView({ behavior: 'smooth' });
}

function toggleVoiceInput() {
  const voiceBtn = document.getElementById('voiceInputBtn');
  const isRecording = voiceBtn.classList.contains('recording');
  
  if (!isRecording) {
    // Start recording simulation
    voiceBtn.classList.add('recording');
    voiceBtn.textContent = '🔴 Recording...';
    
    // Simulate voice recognition after 3 seconds
    setTimeout(() => {
      voiceBtn.classList.remove('recording');
      voiceBtn.textContent = '🎤 Voice Input';
      
      // Simulate voice input result
      const symptomTextarea = document.getElementById('symptomDescription');
      symptomTextarea.value = 'मुझे सिरदर्द और बुखार है (I have headache and fever)';
      
      showToast('Voice input captured successfully', 'success');
    }, 3000);
  }
}

function loadHealthRecords() {
  const historyContainer = document.getElementById('medicalHistory');
  historyContainer.innerHTML = '';
  
  appData.healthRecords.forEach(record => {
    const recordCard = createHealthRecordCard(record);
    historyContainer.appendChild(recordCard);
  });
}

function createHealthRecordCard(record) {
  const card = document.createElement('div');
  card.className = 'history-item';
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };
  
  card.innerHTML = `
    <div class="history-header">
      <span class="history-date">${formatDate(record.date)}</span>
      <span class="history-type">${record.type}</span>
    </div>
    <div class="history-content">
      <h4>${record.diagnosis || record.test || 'Medical Record'}</h4>
      <div class="history-details">
        ${record.doctor ? `<p><strong>Doctor:</strong> ${record.doctor}</p>` : ''}
        ${record.result ? `<p><strong>Result:</strong> ${record.result}</p>` : ''}
        ${record.status ? `<p><strong>Status:</strong> ${record.status}</p>` : ''}
        ${record.prescription ? `<p><strong>Prescription:</strong> ${record.prescription.join(', ')}</p>` : ''}
        ${record.notes ? `<p><strong>Notes:</strong> ${record.notes}</p>` : ''}
      </div>
    </div>
  `;
  
  return card;
}

function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  
  // Update tab panels
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  document.getElementById(`${tabName}Tab`).classList.add('active');
}

function loadPharmacies() {
  const pharmaciesContainer = document.getElementById('pharmaciesList');
  pharmaciesContainer.innerHTML = '';
  
  appData.pharmacies.forEach(pharmacy => {
    const pharmacyCard = createPharmacyCard(pharmacy);
    pharmaciesContainer.appendChild(pharmacyCard);
  });
}

function createPharmacyCard(pharmacy) {
  const card = document.createElement('div');
  card.className = 'pharmacy-card';
  
  const medicinesList = pharmacy.medicines.map(med => {
    const stockClass = med.availability.replace('-', '');
    return `
      <div class="medicine-item">
        <span class="medicine-name">${med.name}</span>
        <div class="medicine-status">
          <span class="stock-indicator stock-${stockClass}">${med.availability.replace('-', ' ')}</span>
          <span class="medicine-price">${med.price}</span>
        </div>
      </div>
    `;
  }).join('');
  
  card.innerHTML = `
    <div class="pharmacy-header">
      <div class="pharmacy-info">
        <h4>${pharmacy.name}</h4>
        <p class="pharmacy-address">${pharmacy.address}</p>
        <p class="pharmacy-distance">📍 ${pharmacy.distance}</p>
      </div>
      <div class="pharmacy-contact">
        <button class="contact-btn" onclick="callPharmacy('${pharmacy.phone}')">📞 Call</button>
      </div>
    </div>
    <div class="medicines-list">
      <h5>Medicine Availability</h5>
      ${medicinesList}
    </div>
  `;
  
  return card;
}

function callPharmacy(phoneNumber) {
  showToast(`Calling ${phoneNumber}...`, 'success');
  // In a real app, this would initiate a phone call
}

function searchMedicines() {
  const query = document.getElementById('medicineSearch').value.toLowerCase();
  const resultContainer = document.getElementById('medicineResults');
  
  if (!query.trim()) {
    resultContainer.style.display = 'none';
    return;
  }
  
  // Search through all pharmacy medicines
  const results = [];
  appData.pharmacies.forEach(pharmacy => {
    pharmacy.medicines.forEach(medicine => {
      if (medicine.name.toLowerCase().includes(query)) {
        results.push({
          medicine: medicine,
          pharmacy: pharmacy
        });
      }
    });
  });
  
  if (results.length > 0) {
    displaySearchResults(results);
    resultContainer.style.display = 'block';
  } else {
    resultContainer.innerHTML = '<p>No medicines found matching your search.</p>';
    resultContainer.style.display = 'block';
  }
}

function displaySearchResults(results) {
  const resultContainer = document.getElementById('medicineResults');
  
  const resultsHTML = results.map(result => {
    const stockClass = result.medicine.availability.replace('-', '');
    return `
      <div class="search-result-item">
        <div class="result-medicine">
          <h4>${result.medicine.name}</h4>
          <p class="result-pharmacy">${result.pharmacy.name} - ${result.pharmacy.distance}</p>
        </div>
        <div class="result-status">
          <span class="stock-indicator stock-${stockClass}">${result.medicine.availability.replace('-', ' ')}</span>
          <span class="medicine-price">${result.medicine.price}</span>
        </div>
      </div>
    `;
  }).join('');
  
  resultContainer.innerHTML = `
    <h3>Search Results</h3>
    <div class="search-results">
      ${resultsHTML}
    </div>
  `;
}

function makeEmergencyCall(number) {
  showLoadingOverlay('Connecting emergency services...');
  
  setTimeout(() => {
    hideLoadingOverlay();
    showToast(`Emergency call initiated to ${number}`, 'success');
    
    // Simulate emergency response
    setTimeout(() => {
      showToast('Emergency services have been notified of your location', 'success');
    }, 3000);
  }, 2000);
}

function clearOfflineData() {
  if (confirm('Are you sure you want to clear all offline data? This cannot be undone.')) {
    localStorage.clear();
    showToast('Offline data cleared successfully', 'success');
  }
}

function updateConnectionStatus() {
  const connectionDots = document.querySelectorAll('#connectionStatus, #dashboardConnectionStatus');
  const connectionTexts = document.querySelectorAll('#connectionText, #dashboardConnectionText');
  
  connectionDots.forEach(dot => {
    dot.className = `status-dot ${isOnline ? 'online' : 'offline'}`;
  });
  
  connectionTexts.forEach(text => {
    const translations = appData.languages[currentLanguage];
    text.textContent = isOnline ? (translations.online || 'Online') : (translations.offline || 'Offline');
  });
}

function simulateConnectivity() {
  // Randomly change connectivity status
  isOnline = Math.random() > 0.3; // 70% chance of being online
  updateConnectionStatus();
  
  if (isOnline) {
    showToast('Connection restored - syncing data', 'success');
  } else {
    showToast('Connection lost - working offline', 'warning');
  }
}

function showLoadingOverlay(message) {
  const overlay = document.getElementById('loadingOverlay');
  const loadingText = document.getElementById('loadingText');
  
  loadingText.textContent = message;
  overlay.classList.remove('hidden');
}

function hideLoadingOverlay() {
  const overlay = document.getElementById('loadingOverlay');
  overlay.classList.add('hidden');
}

function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toastContainer');
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <p style="margin: 0; font-size: var(--font-size-sm);">${message}</p>
  `;
  
  toastContainer.appendChild(toast);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease-out reverse';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 4000);
}

// PWA Service Worker Registration (Simulation)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // In a real PWA, you would register an actual service worker here
    console.log('PWA features available');
    showToast('App ready for offline use', 'success');
  });
}

// Simulate offline data storage
function saveOfflineData(key, data) {
  try {
    localStorage.setItem(`nabha-sehat-${key}`, JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save offline data:', e);
  }
}

function getOfflineData(key) {
  try {
    const data = localStorage.getItem(`nabha-sehat-${key}`);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.warn('Could not retrieve offline data:', e);
    return null;
  }
}

// Auto-save important data
setInterval(() => {
  if (!isOnline) {
    saveOfflineData('patient-profile', appData.patientProfile);
    saveOfflineData('health-records', appData.healthRecords);
    saveOfflineData('last-sync', new Date().toISOString());
  }
}, 60000); // Save every minute when offline

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    // Close current screen and go back
    if (currentScreen !== 'dashboardScreen' && currentScreen !== 'languageScreen') {
      showScreen('dashboardScreen');
    }
  }
});

// Focus management for accessibility
function manageFocus() {
  // Ensure proper focus management when switching screens
  const activeScreen = document.querySelector('.screen.active');
  if (activeScreen) {
    const firstFocusable = activeScreen.querySelector('button, input, select, textarea, a, [tabindex]:not([tabindex="-1"])');
    if (firstFocusable) {
      firstFocusable.focus();
    }
  }
}

// Add focus management to screen transitions
const originalShowScreen = showScreen;
showScreen = function(screenId) {
  originalShowScreen(screenId);
  setTimeout(manageFocus, 100);
};

// Initialize voice recognition simulation
function initVoiceRecognition() {
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    console.log('Speech recognition available');
  } else {
    console.log('Speech recognition not available - using simulation');
  }
}

// Call voice recognition initialization
initVoiceRecognition();