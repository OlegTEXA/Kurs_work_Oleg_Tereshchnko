
document.addEventListener('DOMContentLoaded', function() {

    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {

            filterButtons.forEach(btn => btn.classList.remove('active'));

            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            

            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                } else {
                    const cardLevel = card.getAttribute('data-level');
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (cardLevel === filterValue || cardCategory === filterValue) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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


    const menuButton = document.querySelector('.btn-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuButton && navLinks) {
        menuButton.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }


    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.project-actions')) {
                const projectTitle = this.querySelector('.project-title').textContent;
                alert(`Перехід до детального огляду проекту: ${projectTitle}`);

            }
        });
    });


    document.querySelectorAll('.btn-outline').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectTitle = this.closest('.project-card').querySelector('.project-title').textContent;
            alert(`Детальний огляд проекту: ${projectTitle}\n\nТут буде сторінка з повним описом, схемами, кодом та інструкціями.`);
        });
    });

    document.querySelector('.hero-actions .btn-secondary')?.addEventListener('click', function() {
        document.querySelector('#projects').scrollIntoView({
            behavior: 'smooth'
        });
    });
ns
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card, .resource-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    console.log('IoT Projects Hub initialized successfully!');
    console.log('Available features:');
    console.log('- Project filtering by difficulty and category');
    console.log('- Smooth navigation');
    console.log('- Responsive design');
    console.log('- Interactive project cards');
    console.log('- Mobile-friendly interface');
});

function searchProjects(query) {
    console.log(`Searching for: ${query}`);
}

function loadMoreProjects() {
    console.log('Loading more projects...');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { searchProjects, loadMoreProjects };
}


const snigBtn = document.querySelector('.snig_button');
let snowActive = false;

snigBtn.addEventListener('click', function() {
    if (!snowActive) {
        // Увімкнення
        new Snow(); 
        snowActive = true;
        this.innerHTML = '❌';  
    } else {
         
        const snowBox = document.querySelector('.snowflakes-box');
        
        if (snowBox) {
            snowBox.remove();  
        }
        
        snowActive = false;
        this.innerHTML = '❄️'; 
    }
});
