document.addEventListener('DOMContentLoaded', () => {
    
    // Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Remove background scrolling while loading
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.style.overflow = ''; // Restore scrolling
            
            // Remove from DOM after fade out transition
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 2000);
    }

    // Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    mobileBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Scroll Reveal Animation
    function reveal() {
        var reveals = document.querySelectorAll(".reveal");
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var elementTop = reveals[i].getBoundingClientRect().top;
            var elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add("active");
            }
        }
    }
    window.addEventListener("scroll", reveal);
    
    // Trigger reveal on load
    setTimeout(reveal, 100);

    // Product Configurator Logic
    const optionCards = document.querySelectorAll('.option-card');
    const quantityInput = document.getElementById('qty-input');
    const totalPriceEl = document.getElementById('total-price');
    const buyBtn = document.getElementById('btn-buy');

    let selections = {};

    function updateSummary() {
        let priceMultiplier = 1;

        // Update the DOM for summary items
        for (const [group, value] of Object.entries(selections)) {
            const summaryEl = document.getElementById(`summary-${group}`);
            if (summaryEl) {
                summaryEl.textContent = value.name;
            }
            if (value.priceFactor) {
                priceMultiplier *= value.priceFactor;
            }
        }

        const qty = quantityInput ? parseInt(quantityInput.value) || 100 : 100;
        
        // Dummy calculation (e.g., base R$ 1,50 per unit * multiplier)
        const unitPrice = 1.50 * priceMultiplier;
        const total = (unitPrice * qty).toFixed(2);

        if (totalPriceEl) {
            totalPriceEl.textContent = `R$ ${total.replace('.', ',')}`;
        }
        
        // Update WhatsApp Link
        if (buyBtn) {
            const productTitle = document.querySelector('.config-product-title')?.textContent || 'Produto';
            let msg = `Olá, gostaria de consultar o preço para: *${productTitle}*\n\n`;
            for (const [group, value] of Object.entries(selections)) {
                 msg += `- ${group.charAt(0).toUpperCase() + group.slice(1)}: ${value.name}\n`;
            }
            msg += `- Quantidade: ${qty}\n`;
            const encodedMsg = encodeURIComponent(msg);
            buyBtn.href = `https://api.whatsapp.com/send?phone=556232113801&text=${encodedMsg}`;
        }
    }

    optionCards.forEach(card => {
        card.addEventListener('click', function() {
            const group = this.dataset.group;
            const priceFactor = parseFloat(this.dataset.priceFactor) || 1;
            
            // Remove selected from group
            document.querySelectorAll(`.option-card[data-group="${group}"]`).forEach(c => {
                c.classList.remove('selected');
            });
            
            this.classList.add('selected');
            
            selections[group] = {
                name: this.querySelector('.option-name').textContent,
                priceFactor: priceFactor
            };
            
            updateSummary();
        });
    });

    if (quantityInput) {
        quantityInput.addEventListener('input', updateSummary);
    }
    
    // Auto select first option of each group on load
    if (optionCards.length > 0) {
        const groups = [...new Set(Array.from(optionCards).map(c => c.dataset.group))];
        groups.forEach(g => {
            const firstInGroup = document.querySelector(`.option-card[data-group="${g}"]`);
            if (firstInGroup) {
                firstInGroup.classList.add('selected');
                selections[g] = {
                    name: firstInGroup.querySelector('.option-name').textContent,
                    priceFactor: parseFloat(firstInGroup.dataset.priceFactor) || 1
                };
            }
        });
        updateSummary();
    }
});

