document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Portfolio Filtering Logic ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- 2. YouTube Inline Playback Logic ---
    const videoItems = document.querySelectorAll('.portfolio-item.video');

    videoItems.forEach(item => {
        item.addEventListener('click', function() {
            // Check if it already has an iframe so it doesn't reload if clicked twice
            if (!this.querySelector('iframe')) {
                const videoId = this.getAttribute('data-youtube');
                
                // Create the YouTube iframe dynamically
                // ?autoplay=1 ensures it starts playing right when clicked
                const iframeHTML = `
                    <iframe 
                        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen>
                    </iframe>
                `;
                
                // Replace the placeholder content with the video player
                this.innerHTML = iframeHTML;
            }
        });
    });
// --- 3. Contact Form Email Logic ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevents the page from refreshing

            // Get the values the user typed
            const name = document.getElementById('senderName').value;
            const email = document.getElementById('senderEmail').value;
            const message = document.getElementById('senderMessage').value;

            // Format the email subject and body
            const emailSubject = encodeURIComponent(`New Portfolio Message from ${name}`);
            const emailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

            // Open the default email app with your email address
            window.location.href = `mailto:tengkutasnimaman1@gmail.com?subject=${emailSubject}&body=${emailBody}`;
        });
    }
	
	// --- 5. Animasi Muncul dari Bawah (Scroll Animation) ---
    // Gunakan Intersection Observer untuk kesan bila elemen masuk dalam skrin
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Kalau elemen dah mula nampak di skrin
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { 
        threshold: 0.1 // Bermaksud animasi bermula bila 10% bahagian elemen tu dah nampak
    });

    // Cari semua elemen yang ada class 'animate-on-scroll' dan suruh observer perhati
    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));
	
	

});