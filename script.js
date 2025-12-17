document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Nav ---
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('#nav-links');
    const navLinks = document.querySelectorAll('#nav-links li');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
        });
    });

    // --- Resume Download Logic ---
   // --- Resume Download Logic (Turn Portfolio into PDF) ---
    const resumeBtn = document.getElementById('downloadResume');
    resumeBtn.addEventListener('click', () => {
        window.print(); // This opens the browser's print/save as PDF window
    });

    // --- Project Data ---
    const projectData = [
    {
        id: 1,
        title: "MealMate",
        type: "Mobile",
        image: "mealmate.jfif",
        isMobile: true,
        desc: "A smart meal planning and recipe finder app with weekly planner, ingredient-based search, and shopping list generation.",
        features: [
            "Ingredient-based recipe search",
            "Weekly meal planner",
            "Smart shopping list generation",
            "SQLite local storage",
            "User login system"
        ],
        tech: ["Kotlin", "Android Studio", "SQLite"]
    },
    {
        id: 2,
        title: "WasteWise",
        type: "Web App",
        image: "wastewise.JPG",
        isMobile: false,
        desc: "A sustainability-focused waste management system with item scanning, gamification, and educational content.",
        features: [
            "Item scanning + classification",
            "Gamification",
            "Educational resources",
            "Community clean-up tracker"
        ],
        tech: ["React", "MySQL", "Node.js"]
    },
    {
        id: 3,
        title: "WordWeave",
        type: "Mobile",
        image: "wordweave.jfif",
        isMobile: true,
        desc: "A word puzzle game with CS-related questions, levels, and a timer.",
        features: [
            "Jumbled letters",
            "Level progression",
            "Timer system",
            "CS-themed questions"
        ],
        tech: ["Kotlin", "Android Studio"]
    },
    {
        id: 4,
        title: "CashFlow System",
        type: "Mobile",
        image: "cashflow1.jfif",
        isMobile: true,
        desc: "A Flutter-based office cash flow and attendance monitoring app.",
        features: [
            "Role-based authentication",
            "Attendance logging",
            "Admin cash-in",
            "Employee cash-out"
        ],
        tech: ["Flutter", "Supabase"]
    },
    {
        id: 5,
        title: "Simple Butterflyfish Detector",
        type: "Mobile",
        image: "butterflyfish.jfif",
        isMobile: true,
        desc: "An AI-powered mobile app that detects and classifies butterflyfish species using a TensorFlow Lite model.",
        features: [
            "Real-time fish detection",
            "Butterflyfish species classification",
            "Camera-based image capture",
            "On-device inference"
        ],
        tech: ["Kotlin", "TensorFlow Lite", "Android Studio"]
    },
    {
        id: 6,
        title: "Lianga Birthing Clinic System",
        type: "Web App",
        image: "liangabirth.JPG",
        isMobile: false,
        desc: "A clinic management system designed for Lianga Birthing Clinic to manage patients, records, and daily operations.",
        features: [
            "Patient record management",
            "Appointment tracking",
            "Staff and user roles",
            "Clinic reporting system"
        ],
        tech: ["PHP", "MySQL", "Bootstrap"]
    }
];

    // --- Modal Logic ---
    const modal = document.getElementById("projectModal");
    const closeBtn = document.querySelector(".close-modal");
    
    // Modal Elements
    const mTitle = document.getElementById("modalTitle");
    const mType = document.getElementById("modalType");
    const mImg = document.getElementById("modalImg");
    const mDesc = document.getElementById("modalDesc");
    const mFeatures = document.getElementById("modalFeatures");
    const mTech = document.getElementById("modalTech");

    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = parseInt(btn.getAttribute('data-id'));
            const project = projectData.find(p => p.id === projectId);

            if (project) {
                mTitle.textContent = project.title;
                mType.textContent = project.type;
                mImg.src = project.image;
                mDesc.textContent = project.desc;
                
                // Adjust modal image style based on type
                if(project.isMobile) {
                    mImg.style.background = "radial-gradient(circle at center, #e0f7fa 0%, #cfd8dc 100%)";
                    mImg.style.objectFit = "contain";
                } else {
                    mImg.style.background = "#f0f0f0";
                    mImg.style.objectFit = "contain";
                }

                // Features
                mFeatures.innerHTML = "";
                project.features.forEach(f => {
                    const li = document.createElement('li');
                    li.textContent = f;
                    mFeatures.appendChild(li);
                });

                // Tech Stack
                mTech.innerHTML = "";
                project.tech.forEach(t => {
                    const span = document.createElement('span');
                    span.textContent = t;
                    mTech.appendChild(span);
                });

                modal.style.display = "block";
            }
        });
    });

    closeBtn.addEventListener('click', () => modal.style.display = "none");
    window.addEventListener('click', (e) => {
        if (e.target == modal) modal.style.display = "none";
    });
});
