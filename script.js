// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Basic Time Update
    const lastCheckElement = document.getElementById('last-check');
    const leakTimeElement = document.getElementById('leak-time');

    function updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        // Only update if elements exist (simple prototype safety)
        if (lastCheckElement) {
             // For prototype, let's keep it static "08:00" as per design or update?
             // Let's make it look "live" but consistent with the mockup feel
        }
    }

    // Navigation interaction
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked
            item.classList.add('active');
            
            // In a real app, this would change pages. 
            // For now, it just visualizes the selection.
        });
    });

    console.log("AquaSmart Prototype Loaded");
});
