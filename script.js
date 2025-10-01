document.addEventListener('DOMContentLoaded', () => {

    const textBoxes = document.querySelectorAll('.text-box');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });
    textBoxes.forEach(box => observer.observe(box));

    const navLinks = document.querySelectorAll('.nav-btn');
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-btn');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80;
            const sectionHeight = section.clientHeight;
            if(pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight){
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(li => {
            li.classList.remove('active');
            if(li.getAttribute('href').substring(1) === current){
                li.classList.add('active');
            }
        });
    });

    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if(preloader){
            setTimeout(()=>{ preloader.classList.add('hidden'); }, 3000);
        }
    });
});

/*
⚡ Author & Owner: Muhammad Ahmed
⚡ All scripts and interactive features of this website are created and owned by Muhammad Ahmed.
⚡ © 2025 Muhammad Ahmed. All rights reserved.
*/
