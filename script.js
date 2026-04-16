document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('card');
    const closeBtn = document.getElementById('closeBtn');
    const navButtons = document.querySelectorAll('.nav-btn');
    const contentSections = document.querySelectorAll('.content-section');
    const activeIndicator = document.querySelector('.nav-active-indicator');
    const topNav = document.querySelector('.top-nav');

    let currentSectionIndex = 0;
    let isScrolling = false;

    card.addEventListener('click', (e) => {
        if (!card.classList.contains('active') && !e.target.closest('.close-btn')) {
            card.classList.remove('closing');
            card.classList.add('active');
        }
    });

    closeBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        card.classList.add('closing');
        card.classList.remove('active');

        card.addEventListener('animationend', (e) => {
            if (e.animationName === 'closeCardAnimation') {
                 card.classList.remove('closing');
            }
        }, { once: false });
    });

    function navigateTo(index) {
        if (index < 0 || index >= navButtons.length) return;
        currentSectionIndex = index;
        navButtons.forEach(btn => btn.classList.remove('active'));
        navButtons[currentSectionIndex].classList.add('active');
        contentSections.forEach(section => section.classList.remove('active'));
        contentSections[currentSectionIndex].classList.add('active');
        moveIndicator(navButtons[currentSectionIndex]);
    }

    function moveIndicator(targetButton) {
        if(!targetButton) return;
        const buttonRect = targetButton.getBoundingClientRect();
        const navRect = topNav.getBoundingClientRect();
        activeIndicator.style.width = `${buttonRect.width}px`;
        activeIndicator.style.left = `${buttonRect.left - navRect.left}px`;
    }

    setTimeout(() => {
        if (navButtons.length > 0) {
            moveIndicator(navButtons[0]);
        }
    }, 50);

    navButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateTo(index);
        });
    });

    window.addEventListener('wheel', (event) => {
        if (!card.classList.contains('active') || isScrolling) {
            return;
        }
        const scrollDirection = event.deltaY;
        if (scrollDirection > 0) {
            navigateTo(currentSectionIndex + 1);
        } else {
            navigateTo(currentSectionIndex - 1);
        }
        isScrolling = true;
        setTimeout(() => {
            isScrolling = false;
        }, 800);
    });

    const projectCostSlider = document.getElementById('projectCost');
    const projectCountSlider = document.getElementById('projectCount');
    const projectCostValue = document.getElementById('projectCostValue');
    const projectCountValue = document.getElementById('projectCountValue');
    const annualSavings = document.getElementById('annualSavings');

    const formatter = new Intl.NumberFormat('en-US');

    function calculateSavings() {
        if (!projectCostSlider) return;

        const cost = parseFloat(projectCostSlider.value);
        const count = parseInt(projectCountSlider.value);
        const errorCostPercentage = 0.15;
        const savedAmount = cost * count * errorCostPercentage;

        projectCostValue.textContent = formatter.format(cost);
        projectCountValue.textContent = count;
        annualSavings.textContent = '$' + formatter.format(Math.round(savedAmount));
    }

    if (projectCostSlider && projectCountSlider) {
        projectCostSlider.addEventListener('input', calculateSavings);
        projectCountSlider.addEventListener('input', calculateSavings);
        calculateSavings();
    }
});
