// Function to load Header and Footer
async function loadComponents() {
    try {
        const headerRes = await fetch('/components/header.html');
        document.getElementById('header-placeholder').innerHTML = await headerRes.text();

        const footerRes = await fetch('/components/footer.html');
        document.getElementById('footer-placeholder').innerHTML = await footerRes.text();
    } catch (err) {
        console.error("Error loading components:", err);
    }
}

// Function to handle mobile menu toggle
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

window.onload = loadComponents;

// Add this to your main.js
const script = document.createElement('script');
script.src = "https://www.googletagmanager.com/gtag/js?id=YOUR_ID";
script.async = true;
document.head.appendChild(script);