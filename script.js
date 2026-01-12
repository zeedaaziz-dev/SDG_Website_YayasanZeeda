// ==========================================
// 1. jQuery: Smooth Scroll & Animations
// ==========================================
$(document).ready(function(){
    
    // --- A. Mobile Menu Toggle (Hamburger) ---
    // This makes the menu open/close on phones
    $('#mobile-menu').click(function(){
        $('.nav-links').toggleClass('active');
        $(this).toggleClass('active'); // Optional: can be used to animate the burger icon
    });

    // --- B. Close Menu when a link is clicked ---
    $('.nav-links a').click(function(){
        $('.nav-links').removeClass('active');
        $('#mobile-menu').removeClass('active');
    });

    // --- C. Smooth Scroll ---
    $("a").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80 // -80 offset for fixed header
            }, 800);
        }
    });

    // --- D. Progress Bar Animation ---
    // Extract numbers, calculate %, and animate
    var target = parseFloat($("#targetAmount").text().replace(/,/g, ''));
    var current = parseFloat($("#currentAmount").text().replace(/,/g, ''));
    var percentage = (current / target) * 100;
    
    if (percentage > 100) percentage = 100;

    // Animate width
    $('#myProgressBar').animate({
        width: percentage + "%"
    }, 2000); // 2 seconds animation

    // Animate numbers counting up (Optional Visual Flair)
    $({ Counter: 0 }).animate({ Counter: percentage }, {
        duration: 2000,
        easing: 'swing',
        step: function () {
            $('#myProgressBar').text(Math.ceil(this.Counter) + "%");
        }
    });

    // --- E. Scroll Spy (Highlight Active Menu) ---
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop() + 100;

        // Loop through each section
        $('section').each(function(i) {
            if ($(this).position().top <= scrollDistance) {
                $('.nav-links a.active').removeClass('active');
                $('.nav-links a').eq(i).addClass('active');
            }
        });
    });
});

// ==========================================
// 2. Vanilla JS: Form Logic
// ==========================================

// Toggle Dropdown for Government Aid
function toggleBantuanList() {
    var status = document.getElementById("statusBantuan").value;
    var list = document.getElementById("senaraiBantuan");
    
    if (status === "ya") {
        list.style.display = "block"; // Use Flex or Block based on CSS
        // Add a small fade-in effect via opacity if desired
        list.style.opacity = "0";
        setTimeout(() => list.style.opacity = "1", 100);
    } else {
        list.style.display = "none";
        // Uncheck boxes if user hides the section
        var checkboxes = list.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(cb => cb.checked = false);
    }
}

// ==========================================
// 3. Carousel Logic (Auto + Manual Buttons)
// ==========================================
document.addEventListener("DOMContentLoaded", function(){
    
    const slider = document.getElementById('slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if(slider) {
        const images = slider.querySelectorAll('img');
        let counter = 0;
        const size = 100; // 100% width
        let slideInterval; 

        // Fix: Ensure we don't slide past empty space
        const maxSlides = images.length - 1;

        const nextSlide = () => {
            if (counter >= maxSlides) {
                counter = -1; // Reset to start
            }
            counter++;
            slider.style.transform = 'translateX(' + (-size * counter) + '%)';
        }

        const prevSlide = () => {
            if (counter <= 0) {
                counter = maxSlides + 1; // Go to end
            }
            counter--;
            slider.style.transform = 'translateX(' + (-size * counter) + '%)';
        }

        const startSlider = () => {
            slideInterval = setInterval(nextSlide, 3500); // Changed to 3.5s for better readability
        }

        const stopSlider = () => {
            clearInterval(slideInterval);
        }

        // Manual Controls
        if(nextBtn) {
            nextBtn.addEventListener('click', () => {
                stopSlider();
                nextSlide();
                startSlider();
            });
        }

        if(prevBtn) {
            prevBtn.addEventListener('click', () => {
                stopSlider();
                prevSlide();
                startSlider();
            });
        }

        // Pause on Hover
        const galleryWrapper = document.querySelector('.gallery-wrapper');
        if(galleryWrapper) {
            galleryWrapper.addEventListener('mouseenter', stopSlider);
            galleryWrapper.addEventListener('mouseleave', startSlider);
        }
        
        startSlider();
    }
});

// ==========================================
// 4. Form Submit Handling & Validation
// ==========================================
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple Validation Check
        let isValid = true;
        const inputs = this.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            if(!input.value) {
                isValid = false;
                input.style.border = "2px solid red";
            } else {
                input.style.border = "1px solid #ddd";
            }
        });

        if(isValid) {
            if(this.id === "formSemakan") {
                // Simulate a database check
                alert("Status: PERMOHONAN DITERIMA.\n\nMaklumat sedang disemak oleh jawatankuasa Yayasan Zeeda.");
            } else {
                alert("Terima Kasih! Borang telah berjaya dihantar. Pihak kami akan menghubungi anda dalam masa 3 hari bekerja.");
                this.reset(); // Clear the form after success
            }
        } else {
            alert("Sila lengkapkan semua ruangan yang bertanda.");
        }
    });
});