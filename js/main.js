/**
 * DataHeal AI - Main JavaScript
 * Handles UI interactions, file upload simulation, and mock data display
 */

// ========================================
// Mock Data for Results
// ========================================
const mockResults = [
    {
        record: 1,
        field: "Age",
        original: "150",
        corrected: "50",
        confidenceBefore: 12,
        confidenceAfter: 95,
        status: "corrected"
    },
    {
        record: 3,
        field: "Income",
        original: "5000000",
        corrected: "50000",
        confidenceBefore: 18,
        confidenceAfter: 92,
        status: "corrected"
    },
    {
        record: 7,
        field: "Education",
        original: "PhD (Age: 18)",
        corrected: "High School",
        confidenceBefore: 8,
        confidenceAfter: 88,
        status: "corrected"
    },
    {
        record: 12,
        field: "Experience",
        original: "25 years (Age: 22)",
        corrected: "2 years",
        confidenceBefore: 5,
        confidenceAfter: 94,
        status: "corrected"
    },
    {
        record: 15,
        field: "Satisfaction",
        original: "Very Dissatisfied (Rating: 9/10)",
        corrected: "Very Satisfied",
        confidenceBefore: 15,
        confidenceAfter: 96,
        status: "corrected"
    },
    {
        record: 23,
        field: "Gender",
        original: "Unknown",
        corrected: "Male",
        confidenceBefore: 22,
        confidenceAfter: 85,
        status: "corrected"
    },
    {
        record: 31,
        field: "Country/City",
        original: "Japan, Paris",
        corrected: "Japan, Tokyo",
        confidenceBefore: 20,
        confidenceAfter: 91,
        status: "corrected"
    },
    {
        record: 45,
        field: "Employment Status",
        original: "Retired (Age: 25)",
        corrected: "Employed",
        confidenceBefore: 10,
        confidenceAfter: 93,
        status: "corrected"
    },
    {
        record: 52,
        field: "Annual Leave",
        original: "365 days",
        corrected: "25 days",
        confidenceBefore: 6,
        confidenceAfter: 97,
        status: "corrected"
    },
    {
        record: 67,
        field: "Children",
        original: "15 (Age: 20)",
        corrected: "0",
        confidenceBefore: 4,
        confidenceAfter: 89,
        status: "corrected"
    },
    {
        record: 78,
        field: "Response Date",
        original: "2030-05-15",
        corrected: "2025-05-15",
        confidenceBefore: 25,
        confidenceAfter: 98,
        status: "corrected"
    },
    {
        record: 89,
        field: "Working Hours",
        original: "168 hrs/week",
        corrected: "40 hrs/week",
        confidenceBefore: 8,
        confidenceAfter: 95,
        status: "corrected"
    },
    {
        record: 94,
        field: "Marital Status",
        original: "Married (Age: 12)",
        corrected: "Single",
        confidenceBefore: 3,
        confidenceAfter: 90,
        status: "corrected"
    }
];

// ========================================
// DOM Elements
// ========================================
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const fileRemove = document.getElementById('fileRemove');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('results');
const uploadSection = document.getElementById('upload');
const loadingOverlay = document.getElementById('loadingOverlay');
const resultsTableBody = document.getElementById('resultsTableBody');
const newAnalysisBtn = document.getElementById('newAnalysisBtn');
const progressAfter = document.getElementById('progressAfter');

// ========================================
// Navigation
// ========================================
// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// Update active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    // Navbar background on scroll
    if (scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    // Active link
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ========================================
// File Upload
// ========================================
// Click to upload
uploadArea.addEventListener('click', () => fileInput.click());

// Drag and drop events
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// File input change
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

// Remove file
fileRemove.addEventListener('click', () => {
    resetUpload();
});

// Handle file selection
function handleFile(file) {
    const validTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    const validExtensions = ['.csv', '.xls', '.xlsx'];
    
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
        showNotification('Please upload a CSV or Excel file', 'error');
        return;
    }
    
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    
    uploadArea.style.display = 'none';
    fileInfo.style.display = 'flex';
    analyzeBtn.disabled = false;
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Reset upload
function resetUpload() {
    fileInput.value = '';
    uploadArea.style.display = 'block';
    fileInfo.style.display = 'none';
    analyzeBtn.disabled = true;
}

// ========================================
// Analysis
// ========================================
analyzeBtn.addEventListener('click', () => {
    startAnalysis();
});

function startAnalysis() {
    // Show loading overlay
    loadingOverlay.classList.add('active');
    
    // Simulate analysis time
    setTimeout(() => {
        loadingOverlay.classList.remove('active');
        showResults();
    }, 2500);
}

function showResults() {
    // Hide upload section content and show results
    uploadSection.style.display = 'none';
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Populate table
    populateResultsTable();
    
    // Animate progress bar
    setTimeout(() => {
        progressAfter.style.width = '91%';
    }, 300);
    
    // Animate stats (count up effect)
    animateStats();
}

function populateResultsTable() {
    resultsTableBody.innerHTML = '';
    
    mockResults.forEach((result, index) => {
        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 0.05}s`;
        row.classList.add('fade-in');
        
        row.innerHTML = `
            <td><strong>#${result.record}</strong></td>
            <td>${result.field}</td>
            <td><span class="original-value">${result.original}</span></td>
            <td><span class="corrected-value">${result.corrected}</span></td>
            <td>
                <div class="confidence-cell">
                    <div class="confidence-bar">
                        <div class="confidence-bar-fill low" style="width: ${result.confidenceBefore}%"></div>
                    </div>
                    <span>${result.confidenceBefore}%</span>
                </div>
            </td>
            <td>
                <div class="confidence-cell">
                    <div class="confidence-bar">
                        <div class="confidence-bar-fill high" style="width: ${result.confidenceAfter}%"></div>
                    </div>
                    <span>${result.confidenceAfter}%</span>
                </div>
            </td>
            <td>
                <span class="status-badge ${result.status}">
                    <i class="fas fa-check"></i>
                    ${capitalizeFirst(result.status)}
                </span>
            </td>
        `;
        
        resultsTableBody.appendChild(row);
    });
}

function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function animateStats() {
    animateValue('issuesCount', 0, 13, 1500);
    animateValue('correctedCount', 0, 13, 1500);
    animateValue('improvementPercent', 0, 19, 1500, '%');
}

function animateValue(elementId, start, end, duration, suffix = '') {
    const element = document.getElementById(elementId);
    const range = end - start;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(start + range * easeOutQuart);
        
        element.textContent = current + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// New Analysis
newAnalysisBtn.addEventListener('click', () => {
    resetUpload();
    resultsSection.style.display = 'none';
    uploadSection.style.display = 'block';
    progressAfter.style.width = '0%';
    uploadSection.scrollIntoView({ behavior: 'smooth' });
});

// ========================================
// Scroll Animations
// ========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(element => {
    observer.observe(element);
});

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Notification System
// ========================================
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'error' ? '#FEE2E2' : '#E0F2FE'};
        color: ${type === 'error' ? '#DC2626' : '#0369A1'};
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);

// ========================================
// Export Results (Mock)
// ========================================
document.querySelector('.btn-export')?.addEventListener('click', () => {
    showNotification('Results exported successfully!', 'info');
});

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.step, .stat-card, .about-card, .about-features li');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
    });
    
    // Re-observe new elements
    animateElements.forEach(element => {
        observer.observe(element);
    });
});
