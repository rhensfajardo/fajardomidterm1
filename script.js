document.addEventListener('DOMContentLoaded', () => {
    // 1. Avatar Image Change - NO CHANGE
    const avatarImage = document.getElementById('avatarImage');
    const changeAvatarBtn = document.getElementById('changeAvatarBtn');
    const avatarImages = [
        'rensu1.jpg', // Default Ichigo-style avatar
        'rensu2.jpeg', // Another Ichigo-style or cool anime avatar
        'rensu3.jpeg'  // A third option
    ];
    let currentAvatarIndex = 0;

    // Preload images to prevent flickering
    avatarImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    changeAvatarBtn.addEventListener('click', () => {
        currentAvatarIndex = (currentAvatarIndex + 1) % avatarImages.length;
        avatarImage.src = avatarImages[currentAvatarIndex];
        // Optional: Add a subtle animation when changing for better UX
        avatarImage.style.transform = 'scale(0.9)';
        setTimeout(() => {
            avatarImage.style.transform = 'scale(1)';
        }, 200);
    });

    // 2. Smooth Scrolling for Navigation - NO CHANGE
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile nav if open
            if (navbarNav.classList.contains('active')) {
                navbarNav.classList.remove('active');
                navToggle.classList.remove('active');
            }

            // Update active state
            document.querySelectorAll('nav ul li a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Set initial active nav link based on current section
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.5 // 50% of section visible
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${entry.target.id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 3. Mobile Navigation Toggle - NO CHANGE
    const navToggle = document.getElementById('navToggle');
    const navbarNav = document.querySelector('.navbar nav ul');

    navToggle.addEventListener('click', () => {
        navbarNav.classList.toggle('active');
        navToggle.classList.toggle('active'); // For hamburger animation
    });

    // 4. Scroll-Triggered Animations (Reveal on Scroll) - NO CHANGE
    const animateOnScroll = () => {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('reveal-text')) {
                        entry.target.classList.add('is-visible');
                    } else if (entry.target.classList.contains('reveal-item')) {
                        entry.target.classList.add('is-visible');
                        // Add floating animation dynamically after reveal
                        if (entry.target.classList.contains('project-card') || entry.target.classList.contains('lab-card')) {
                             entry.target.classList.add('floating');
                        }
                    } else if (entry.target.classList.contains('timeline-item')) {
                        entry.target.classList.add('is-visible');
                    } else if (entry.target.classList.contains('resume-content')) {
                        // For the resume content, trigger its child animations
                        Array.from(entry.target.children).forEach((child, index) => {
                            child.style.animationDelay = `${index * 0.2}s`;
                            child.style.opacity = 1; // Make sure it's visible after delay
                        });
                    }
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }); // Trigger when 20% visible, or 50px before bottom of viewport

        document.querySelectorAll('.reveal-text, .reveal-item, .timeline-item, .resume-content').forEach(element => {
            observer.observe(element);
        });
    };

    animateOnScroll();


    // 5. Modals for Projects and Lab Activities
    const projectModal = document.getElementById('projectModal');
    const activityModal = document.getElementById('activityModal');
    const closeButtons = document.querySelectorAll('.modal .close-button');

    // Project Details (Example data - you'll replace with your actual projects) - NO CHANGE
    const projectsData = {
        1: {
            title: "Google Site Portfolio",
            description: "Welcome to my digital portfolio! I’m Rhens, a IT STtudent, passionate about building creative and functional digital solutions. Here, you’ll find my projects, laboratory activities, and skills that reflect my journey in web development, programming, and design. My goal is to continue learning and growing as a future IT professional who creates meaningful and user-friendly technology.",
            image: "googlesite.png", // Replace with actual images
            link: "https://sites.google.com/view/rensu07/home" // Replace with actual project link
        },
        2: {
            title: "Automated Dry and Wet Trash Segregator Bin",
            description: "Using ultrasonic sensors, the system detects the presence of trash, while moisture sensors identify whether the item is wet or dry. Once identified, the trash is directed to the appropriate compartment. This innovative setup promotes efficient waste management and encourages eco-friendly disposal practices through automation and smart sensing technology.",
            image: "project2.jpeg",
            link: "https://github.com/yourusername/project2"
        }
        // Add more projects
    };

    // Lab Activity Details - UPDATED for single screenshot and simplified description display
    const labActivitiesData = {
        1: {
            title: "Lab Activity 1: Personal Information Webpage",
            description: "<strong>Task:</strong> Create a simple personal information webpage using basic HTML elements. <br><br> <strong>Achieved:</strong> This activity demonstrates how to create a basic personal information webpage using HTML. <br><br> <strong>Technologies:</strong> HTML, CSS, JS.",
            fullScreenshot: "lab1.png", // Path to your main screenshot
            link: "http://uk3YyrqbcAI6qF2:28F62zlRiN4nkPB@localhost:8263/storage/emulated/0/FAJARDO_WEB_DESIGN/html.lab1.html" // Optional: link to a live demo or code
        },
        2: {
            title: "Lab Activity 2: Personal Profile Webpage",
            description: "<strong>Task:</strong> To design a personal webpage that introduces yourself, highlights your skills, and includes links to your social media accounts. <br><br> <strong>Technologies:</strong> HTML5, CSS3, JavaScript.",
            fullScreenshot: "laboratory2.png",
            link: "http://uk3YyrqbcAI6qF2:28F62zlRiN4nkPB@localhost:8263/storage/emulated/0/Miss%20Hannah%20HTML,%20CSS,%20JS/Fajardo_Rhens_Vincent.html"
        },
        3: {
            title: "Lab Activity 3: About Me Interactive Profile",
            description: "<strong>Task:</strong> To create a webpage that introduces yourself with a hidden section that can be shown using a button. <br><br> <strong>Technologies:</strong> HTML, CSS, JavaScript.",
            fullScreenshot: "laboratory3.png",
            link: "http://Dt9XkZ5hpHBtVEt:TZCSWNjlDV1Slb8@localhost:44537/storage/emulated/0/Miss%20Hannah%20HTML,%20CSS,%20JS/act3fajardo.html"
        },
        4: {
            title: "Lab Activity 4: Simple Hover Card Design",
            description: "<strong>Task:</strong> To design a simple hover card that shows an image and a short description with interactive styling. <br><br> <strong>Technologies:</strong> HTML, CSS, JavaScript.",
            fullScreenshot: "lab4.png",
            link: "http://uk3YyrqbcAI6qF2:28F62zlRiN4nkPB@localhost:8263/storage/emulated/0/Miss%20Hannah%20HTML,%20CSS,%20JS/fajardo.html"
        },
        5: {
            title: "Lab Activity 5: Basic Dark Mode Togglr",
            description: "<strong>Task:</strong> This activity demonstrates how to create a simple Dark Mode Toggle feature using HTML, CSS, and JavaScript. When the button is clicked, it switches the webpage’s background and text color by adding or removing a CSS class (darkmode). <br><br> <strong>Achieved:</strong> Technologies:</strong> HTML,CSS, JavaScript.",
            fullScreenshot: "lab5.png",
            link: "http://uk3YyrqbcAI6qF2:28F62zlRiN4nkPB@localhost:8263/storage/emulated/0/FAJARDO_WEB_DESIGN/lab5.html"
        }
    };


    document.querySelectorAll('.view-project-btn').forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.dataset.projectId;
            const project = projectsData[projectId];
            if (project) {
                document.getElementById('modalProjectTitle').textContent = project.title;
                document.getElementById('modalProjectContent').innerHTML = `
                    <p>${project.description}</p>
                    ${project.image ? `<img src="${project.image}" alt="${project.title}">` : ''}
                `;
                const projectLink = document.getElementById('modalProjectLink');
                if (project.link) {
                    projectLink.href = project.link;
                    projectLink.style.display = 'inline-block';
                } else {
                    projectLink.style.display = 'none';
                }
                projectModal.style.display = 'flex'; // Use flex to center
                document.body.classList.add('no-scroll'); // Prevent body scroll
            }
        });
    });

    // UPDATED event listener for Lab Activities to show full screenshot directly
    document.querySelectorAll('.view-activity-screenshot-btn').forEach(button => {
        button.addEventListener('click', function() {
            const activityId = this.dataset.activityId;
            const activity = labActivitiesData[activityId];
            if (activity) {
                document.getElementById('modalActivityTitle').textContent = activity.title;

                let contentHtml = `<p>${activity.description}</p>`; // Use the description for text

                if (activity.fullScreenshot) {
                    contentHtml += `<img src="${activity.fullScreenshot}" alt="${activity.title} Full Screenshot" style="max-width:100%; height:auto; display:block; margin: 20px auto; border: 1px solid var(--border-color);">`;
                }

                document.getElementById('modalActivityContent').innerHTML = contentHtml;

                const activityLink = document.getElementById('modalActivityLink');
                if (activity.link) {
                    activityLink.href = activity.link;
                    activityLink.style.display = 'inline-block';
                } else {
                    activityLink.style.display = 'none';
                }
                activityModal.style.display = 'flex'; // Use flex to center
                document.body.classList.add('no-scroll'); // Prevent body scroll
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.closest('.modal').style.display = 'none';
            document.body.classList.remove('no-scroll'); // Re-enable body scroll
        });
    });

    window.addEventListener('click', (event) => {
        if (event.target === projectModal) {
            projectModal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        }
        if (event.target === activityModal) {
            activityModal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        }
    });

    // 6. Contact Form Validation and Submission - NO CHANGE
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        formMessage.textContent = '';
        formMessage.classList.remove('error', 'success');

        if (!name || !email || !message) {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.classList.add('error');
            return;
        }

        if (!validateEmail(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.classList.add('error');
            return;
        }

        // Simulate form submission
        setTimeout(() => {
            formMessage.textContent = 'Thank you for your message! I will get back to you soon.';
            formMessage.classList.add('success');
            contactForm.reset(); // Clear form
        }, 1000);

        // In a real application, you would send this data to a server:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({ name, email, message })
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         formMessage.textContent = 'Thank you for your message! I will get back to you soon.';
        //         formMessage.classList.add('success');
        //         contactForm.reset();
        //     } else {
        //         formMessage.textContent = data.message || 'There was an error sending your message.';
        //         formMessage.classList.add('error');
        //     }
        // })
        // .catch(error => {
        //     console.error('Error:', error);
        //     formMessage.textContent = 'An unexpected error occurred. Please try again later.';
        //     formMessage.classList.add('error');
        // });
    });

    function validateEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

});

// Add this CSS to style.css for no-scroll class
/*
.no-scroll {
    overflow: hidden;
}
*/