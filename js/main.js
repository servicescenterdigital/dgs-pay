document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    
    const announcementBar = document.getElementById('announcement-bar');
    if (announcementBar && localStorage.getItem('announcementDismissed') === 'true') {
        announcementBar.style.display = 'none';
    }
});

function dismissAnnouncement() {
    const announcementBar = document.getElementById('announcement-bar');
    if (announcementBar) {
        announcementBar.style.display = 'none';
        localStorage.setItem('announcementDismissed', 'true');
    }
}

function copyCode() {
    const codeBlock = document.querySelector('pre code');
    if (codeBlock) {
        const text = codeBlock.textContent;
        navigator.clipboard.writeText(text).then(() => {
            alert('Code copied to clipboard!');
        });
    }
}

function searchDocs() {
    const searchTerm = document.getElementById('search-docs').value.toLowerCase();
    const sections = document.querySelectorAll('.doc-section');
    
    sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes(searchTerm) || searchTerm === '') {
            section.style.display = 'block';
        } else {
            section.style.display = 'none';
        }
    });
}

function highlightActiveSection() {
    const sections = document.querySelectorAll('.doc-section');
    const navLinks = document.querySelectorAll('.doc-nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 150) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.classList.add('active');
        }
    });
}

if (document.querySelector('.doc-sidebar')) {
    window.addEventListener('scroll', highlightActiveSection);
}

const mobileMenuButton = document.getElementById('mobile-menu-button');
if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', function() {
        alert('Mobile menu functionality - would open full-screen navigation');
    });
}
