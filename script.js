// Christy Saly Thomas - Portfolio & Firebase Integration
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

console.log("Firebase script loaded");

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCS7rEzhh0UNNf-BFo0OR9C39CKQfWx7sM",
    authDomain: "portfolio-39419.firebaseapp.com",
    projectId: "portfolio-39419",
    storageBucket: "portfolio-39419.firebasestorage.app",
    messagingSenderId: "373374574263",
    appId: "1:373374574263:web:f45bd3f5595f5dd5613732",
    measurementId: "G-KFR6NT8SBM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

document.addEventListener('DOMContentLoaded', function () {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Contact form handling with Firebase
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            console.log("Form submitted");

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                // Add a new document to the "portfolio_messages" collection
                await addDoc(collection(db, "portfolio_messages"), {
                    name: name,
                    email: email,
                    message: message,
                    timestamp: new Date().toISOString()
                });

                showStatus('✅ Message sent successfully!', 'success');
                contactForm.reset();
            } catch (error) {
                console.error("Error writing to database: ", error);
                alert("Firebase Error: " + error.message);
                showStatus('❌ Error sending message. Please try again.', 'error');
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});

function showStatus(message, type) {
    const status = document.getElementById('formStatus');
    if (status) {
        status.textContent = message;
        status.className = `status ${type}`;

        // Error messages stay longer
        const duration = type === 'error' ? 5000 : 3000;

        setTimeout(() => {
            status.className = '';
            status.textContent = '';
        }, duration);
    }
}
