document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Demo Simulator Logic
    const regionSelect = document.getElementById('region-select');
    const popStat = document.getElementById('demo-pop');
    const latStat = document.getElementById('demo-latency');
    const mapPulses = document.querySelectorAll('.map-pulse');
    const layerToggles = document.querySelectorAll('.layer-toggle');

    // Data for simulation
    const regionData = {
        'all': { pop: '51.6M', lat: '12ms', visiblePulses: ['c-bogota', 'c-medellin', 'c-cali', 'c-barranquilla'] },
        'andina': { pop: '35.2M', lat: '8ms', visiblePulses: ['c-bogota', 'c-medellin'] },
        'caribe': { pop: '10.9M', lat: '18ms', visiblePulses: ['c-barranquilla'] },
        'pacifica': { pop: '4.8M', lat: '15ms', visiblePulses: ['c-cali'] }
    };

    // Handle Region Change
    regionSelect.addEventListener('change', (e) => {
        const selected = e.target.value;
        const data = regionData[selected];
        
        // Add a slight delay to simulate "loading" from AWS
        popStat.textContent = '...';
        latStat.textContent = '...';
        
        setTimeout(() => {
            popStat.textContent = data.pop;
            latStat.textContent = data.lat;
            
            // Toggle pulses
            mapPulses.forEach(pulse => {
                let show = false;
                data.visiblePulses.forEach(vp => {
                    if (pulse.classList.contains(vp)) show = true;
                });
                pulse.style.display = show ? 'block' : 'none';
                
                // Trigger animation restart
                if (show) {
                    pulse.style.animation = 'none';
                    pulse.offsetHeight; /* trigger reflow */
                    pulse.style.animation = null; 
                }
            });
        }, 400); // 400ms simulated AWS response
    });

    // Handle Layer Toggles
    layerToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            // Remove active from all
            layerToggles.forEach(t => {
                t.classList.remove('active');
                const icon = t.querySelector('i');
                icon.setAttribute('data-lucide', 'toggle-left');
            });
            
            // Add active to clicked
            toggle.classList.add('active');
            const icon = toggle.querySelector('i');
            icon.setAttribute('data-lucide', 'toggle-right');
            
            // Re-render icons
            lucide.createIcons();
            
            // Simulate map reload
            mapPulses.forEach(pulse => {
                pulse.style.background = toggle.textContent.includes('Internet') ? '#007EB9' : '#FF9900';
            });
        });
    });

    // Intersection Observer for scroll animations (fade in elements)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply starting styles and observe
    const animatedElements = document.querySelectorAll('.service-card, .diff-card, .tco-container');
    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(el);
    });
});
