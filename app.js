// Global variables
let currentPhase = 1;
const totalPhases = 4;

// Glossary data
const glossaryData = [
    {
        term: "BTP Cockpit",
        definition: "The central, web-based user interface for administering and managing all your SAP BTP accounts, services, and applications"
    },
    {
        term: "Center of Excellence (CoE)",
        definition: "A central, cross-functional team responsible for creating and managing the governance framework for BTP"
    },
    {
        term: "Cloud Foundry",
        definition: "An open-source application platform as a service (PaaS) for deploying, running, and scaling applications on SAP BTP"
    },
    {
        term: "Entitlements",
        definition: "The specific platform services and resources that your organization has the right to use based on your commercial contract with SAP"
    },
    {
        term: "Global Account",
        definition: "The highest-level account in the SAP BTP hierarchy representing your contract with SAP"
    },
    {
        term: "Infrastructure as Code (IaC)",
        definition: "The practice of managing and provisioning technology infrastructure through machine-readable definition files"
    },
    {
        term: "Joule",
        definition: "SAP's generative AI copilot designed to provide proactive and contextualized insights across SAP applications"
    },
    {
        term: "Quotas",
        definition: "The specific amount of an entitled resource assigned from a Global Account to a specific subaccount or directory"
    },
    {
        term: "SAP Business Application Studio (BAS)",
        definition: "A modern, cloud-based development environment on SAP BTP for building business applications"
    },
    {
        term: "SAP Build",
        definition: "A low-code offering that unifies Apps, Process Automation, and Work Zone for users with minimal coding expertise"
    },
    {
        term: "SAP Integration Suite",
        definition: "A key iPaaS service on SAP BTP for connecting and integrating different on-premise and cloud-based systems"
    },
    {
        term: "SAP S/4HANA Cloud",
        definition: "SAP's next-generation, cloud-based ERP system, with BTP as the primary extension and integration platform"
    },
    {
        term: "Subaccount",
        definition: "A subdivision of a Global Account used to structure and manage applications, services, and users"
    },
    {
        term: "Terraform",
        definition: "A popular open-source Infrastructure as Code tool with official SAP provider for automating BTP resource management"
    }
];

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
});

function initializeApp() {
    console.log('Initializing app...');
    setupNavigation();
    setupTabs();
    setupImplementationPhases();
    setupAccordion();
    setupGlossary();
    setupMobileMenu();
    
    // Make sure home section is active initially
    showSection('home');
}

// Navigation functionality
function setupNavigation() {
    console.log('Setting up navigation...');
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Found nav links:', navLinks.length);
    
    navLinks.forEach((link, index) => {
        console.log(`Setting up nav link ${index}:`, link.getAttribute('data-section'));
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Nav link clicked:', this.getAttribute('data-section'));
            const targetSection = this.getAttribute('data-section');
            navigateToSection(targetSection);
        });
    });
}

function navigateToSection(sectionId) {
    console.log('Navigating to section:', sectionId);
    
    try {
        // Show the target section
        showSection(sectionId);
        
        // Update navigation active state
        updateNavigation(sectionId);
        
        // Close mobile menu if open
        closeMobileMenu();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error navigating to section:', error);
        handleNavigationError(error);
    }
}

function showSection(sectionId) {
    console.log('Showing section:', sectionId);
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    console.log('Found sections:', sections.length);
    
    sections.forEach((section, index) => {
        console.log(`Section ${index}:`, section.id);
        section.classList.remove('active');
        section.style.display = 'none';
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    console.log('Target section:', targetSection);
    
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.style.display = 'block';
        console.log('Section activated:', sectionId);
    } else {
        console.error('Section not found:', sectionId);
        // Fallback to home
        const homeSection = document.getElementById('home');
        if (homeSection) {
            homeSection.classList.add('active');
            homeSection.style.display = 'block';
        }
    }
}

function updateNavigation(sectionId) {
    console.log('Updating navigation for:', sectionId);
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
            console.log('Navigation updated for:', sectionId);
        }
    });
}

function closeMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.remove('open');
    }
}

// Tab functionality for Four Pillars
function setupTabs() {
    console.log('Setting up tabs...');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.pillar-content');
    
    console.log('Found tab buttons:', tabButtons.length);
    console.log('Found tab contents:', tabContents.length);

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetPillar = this.getAttribute('data-pillar');
            console.log('Tab clicked:', targetPillar);

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Show corresponding content
            const targetContent = document.getElementById(targetPillar);
            if (targetContent) {
                targetContent.classList.add('active');
                console.log('Tab content activated:', targetPillar);
            }
        });
    });
}

// Implementation Phases functionality
function setupImplementationPhases() {
    console.log('Setting up implementation phases...');
    const phaseMarkers = document.querySelectorAll('.phase-marker');
    const phaseCards = document.querySelectorAll('.phase-card');
    const nextBtn = document.getElementById('nextPhase');
    const prevBtn = document.getElementById('prevPhase');
    const progressFill = document.getElementById('progressFill');

    console.log('Found phase elements:', {
        markers: phaseMarkers.length,
        cards: phaseCards.length,
        nextBtn: !!nextBtn,
        prevBtn: !!prevBtn,
        progressFill: !!progressFill
    });

    // Phase marker click handlers
    phaseMarkers.forEach((marker, index) => {
        marker.addEventListener('click', function() {
            const phase = parseInt(this.getAttribute('data-phase'));
            console.log('Phase marker clicked:', phase);
            goToPhase(phase);
        });
    });

    // Next button handler
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            console.log('Next button clicked, current phase:', currentPhase);
            if (currentPhase < totalPhases) {
                goToPhase(currentPhase + 1);
            }
        });
    }

    // Previous button handler
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            console.log('Previous button clicked, current phase:', currentPhase);
            if (currentPhase > 1) {
                goToPhase(currentPhase - 1);
            }
        });
    }

    function goToPhase(phase) {
        console.log('Going to phase:', phase);
        currentPhase = phase;

        // Update markers
        phaseMarkers.forEach((marker, index) => {
            marker.classList.remove('active');
            if (index + 1 <= phase) {
                marker.classList.add('active');
            }
        });

        // Update cards
        phaseCards.forEach(card => {
            card.classList.remove('active');
            if (parseInt(card.getAttribute('data-phase')) === phase) {
                card.classList.add('active');
            }
        });

        // Update progress bar
        const progressPercentage = (phase / totalPhases) * 100;
        if (progressFill) {
            progressFill.style.width = progressPercentage + '%';
        }

        // Update button states
        if (prevBtn) {
            prevBtn.disabled = phase === 1;
            if (phase === 1) {
                prevBtn.style.opacity = '0.5';
            } else {
                prevBtn.style.opacity = '1';
            }
        }

        if (nextBtn) {
            nextBtn.disabled = phase === totalPhases;
            if (phase === totalPhases) {
                nextBtn.textContent = 'Complete';
                nextBtn.style.opacity = '0.5';
            } else {
                nextBtn.textContent = 'Next →';
                nextBtn.style.opacity = '1';
            }
        }
        
        console.log('Phase updated to:', phase);
    }

    // Initialize first phase
    goToPhase(1);
}

// Accordion functionality for Governance
function setupAccordion() {
    console.log('Setting up accordion...');
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    console.log('Found accordion headers:', accordionHeaders.length);

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            const content = document.getElementById(target);
            const icon = this.querySelector('.accordion-icon');
            
            console.log('Accordion clicked:', target);

            // Toggle active state
            const isActive = this.classList.contains('active');

            // Close all other accordions
            accordionHeaders.forEach(h => {
                h.classList.remove('active');
                const otherContent = document.getElementById(h.getAttribute('data-target'));
                if (otherContent) {
                    otherContent.classList.remove('active');
                }
            });

            // Toggle current accordion
            if (!isActive) {
                this.classList.add('active');
                if (content) {
                    content.classList.add('active');
                }
                console.log('Accordion opened:', target);
            }
        });
    });
}

// Glossary functionality
function setupGlossary() {
    console.log('Setting up glossary...');
    const glossaryContainer = document.getElementById('glossaryTerms');
    const searchInput = document.getElementById('glossarySearch');
    
    console.log('Glossary elements:', {
        container: !!glossaryContainer,
        search: !!searchInput,
        terms: glossaryData.length
    });

    // Render all glossary terms initially
    renderGlossaryTerms(glossaryData);

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            console.log('Searching for:', searchTerm);
            const filteredTerms = glossaryData.filter(item =>
                item.term.toLowerCase().includes(searchTerm) ||
                item.definition.toLowerCase().includes(searchTerm)
            );
            renderGlossaryTerms(filteredTerms);
        });
    }

    function renderGlossaryTerms(terms) {
        if (!glossaryContainer) return;

        if (terms.length === 0) {
            glossaryContainer.innerHTML = '<p class="no-results" style="text-align: center; color: var(--color-text-secondary); padding: var(--space-24);">No terms found matching your search.</p>';
            return;
        }

        glossaryContainer.innerHTML = terms.map(item => `
            <div class="glossary-term">
                <h4>${item.term}</h4>
                <p>${item.definition}</p>
            </div>
        `).join('');
        
        console.log('Rendered glossary terms:', terms.length);
    }
}

// Mobile menu functionality
function setupMobileMenu() {
    console.log('Setting up mobile menu...');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    
    console.log('Mobile menu elements:', {
        toggle: !!navToggle,
        links: !!navLinks
    });

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            console.log('Mobile menu toggle clicked');
            navLinks.classList.toggle('open');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('open');
            }
        });

        // Close menu when clicking on nav links
        const navLinkItems = navLinks.querySelectorAll('.nav-link');
        navLinkItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('open');
            });
        });
    }
}

// Make navigateToSection globally available for HTML onclick handlers
window.navigateToSection = navigateToSection;

// Error handling for navigation
function handleNavigationError(error) {
    console.error('Navigation error:', error);
    // Fallback to home section
    showSection('home');
    updateNavigation('home');
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key to close mobile menu
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.classList.remove('open');
        }
    }

    // Arrow keys for phase navigation when in implementation section
    const implementationSection = document.getElementById('implementation');
    if (implementationSection && implementationSection.classList.contains('active')) {
        if (e.key === 'ArrowRight' && currentPhase < totalPhases) {
            goToPhase(currentPhase + 1);
        } else if (e.key === 'ArrowLeft' && currentPhase > 1) {
            goToPhase(currentPhase - 1);
        }
    }
});

// Add accessibility improvements
function improveAccessibility() {
    console.log('Improving accessibility...');
    
    // Add ARIA labels to interactive elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach((btn, index) => {
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', btn.classList.contains('active'));
        btn.setAttribute('tabindex', btn.classList.contains('active') ? '0' : '-1');
    });

    // Add ARIA labels to phase markers
    const phaseMarkers = document.querySelectorAll('.phase-marker');
    phaseMarkers.forEach((marker, index) => {
        marker.setAttribute('role', 'button');
        marker.setAttribute('aria-label', `Go to phase ${index + 1}`);
        marker.setAttribute('tabindex', '0');
    });

    // Add keyboard navigation for phase markers
    phaseMarkers.forEach(marker => {
        marker.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add focus management for accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.setAttribute('tabindex', '0');
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Initialize accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(improveAccessibility, 500);
});

// Debug function to check section visibility
function debugSections() {
    const sections = document.querySelectorAll('.section');
    console.log('=== Section Debug ===');
    sections.forEach(section => {
        console.log(`${section.id}: active=${section.classList.contains('active')}, display=${getComputedStyle(section).display}`);
    });
}

// Make debug function available globally
window.debugSections = debugSections;