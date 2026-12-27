
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

const languageButtons = document.querySelectorAll(".lang-btn");


// =====================================
// 2. WEBSITE TRANSLATIONS
// =====================================

const translations = {

    en: {

        home: "Home",
        services: "Services",
        gallery: "Gallery",
        contact: "Contact",

        subtitle: "PREMIUM GROOMING SERVICES",
        heroTitle: "Look Sharp.<br>Feel Confident.",
        heroText: "Experience the perfect haircut and grooming style.",

        ownerLabel: "Owned & Managed by",
        callKiran: "Call Kiran",

        servicesTitle: "Our Services",

        haircut: "Haircut",
        haircutDesc: "Fresh and stylish haircut",

        beard: "Beard Trim",
        beardDesc: "Perfect beard styling",

        combo: "Haircut + Beard",
        comboDesc: "Complete grooming package",

        facial: "Facial",
        facialDesc: "Refreshing facial care",

        coloring: "Hair Coloring",
        coloringDesc: "Stylish hair color and makeover",

        straightening: "Hair Straightening",
        straighteningDesc: "Smooth and straight hairstyle",

        massage: "Head Massage",
        massageDesc: "Relaxing head massage",

        galleryTitle: "Haircut Gallery",

        contactTitle: "Contact Us",
        ownerContact: "Owner",
        locationText: "Visit Gruthic Men's Parlour",

        timing: "Open: 7:30 AM – 9:00 PM",
        holiday: "Tuesday: Closed",

        map: "View on Google Maps",
        instagram: "Follow on Instagram",

        tagline: "Look Good. Feel Great."

    },


    kn: {

        home: "ಮುಖಪುಟ",
        services: "ಸೇವೆಗಳು",
        gallery: "ಫೋಟೋಗಳು",
        contact: "ಸಂಪರ್ಕ",

        subtitle: "ಉತ್ತಮ ಪುರುಷರ ಗ್ರೂಮಿಂಗ್ ಸೇವೆಗಳು",
        heroTitle: "ಸ್ಟೈಲಿಶ್ ಆಗಿರಿ.<br>ಆತ್ಮವಿಶ್ವಾಸದಿಂದಿರಿ.",
        heroText: "ನಿಮ್ಮಿಷ್ಟದ ಹೇರ್‌ಕಟ್ ಮತ್ತು ಗ್ರೂಮಿಂಗ್ ಸೇವೆಗಳನ್ನು ಪಡೆಯಿರಿ.",

        ownerLabel: "ಮಾಲೀಕರು ಮತ್ತು ನಿರ್ವಹಣೆ",
        callKiran: "ಕಿರಣ್ ಅವರಿಗೆ ಕರೆ ಮಾಡಿ",

        servicesTitle: "ನಮ್ಮ ಸೇವೆಗಳು",

        haircut: "ಹೇರ್‌ಕಟ್",
        haircutDesc: "ಹೊಸ ಮತ್ತು ಸ್ಟೈಲಿಶ್ ಹೇರ್‌ಕಟ್",

        beard: "ಗಡ್ಡ ಟ್ರಿಮ್",
        beardDesc: "ಪರಿಪೂರ್ಣ ಗಡ್ಡದ ಸ್ಟೈಲಿಂಗ್",

        combo: "ಹೇರ್‌ಕಟ್ + ಗಡ್ಡ",
        comboDesc: "ಸಂಪೂರ್ಣ ಗ್ರೂಮಿಂಗ್ ಸೇವೆ",

        facial: "ಫೇಶಿಯಲ್",
        facialDesc: "ಮುಖದ ಆರೈಕೆ",

        coloring: "ಕೂದಲಿಗೆ ಬಣ್ಣ",
        coloringDesc: "ಸ್ಟೈಲಿಶ್ ಕೂದಲಿನ ಬಣ್ಣ",

        straightening: "ಹೇರ್ ಸ್ಟ್ರೈಟನಿಂಗ್",
        straighteningDesc: "ನಯವಾದ ಮತ್ತು ನೇರ ಕೂದಲಿನ ಸ್ಟೈಲ್",

        massage: "ತಲೆ ಮಸಾಜ್",
        massageDesc: "ಆರಾಮದಾಯಕ ತಲೆ ಮಸಾಜ್",

        galleryTitle: "ಹೇರ್‌ಕಟ್ ಫೋಟೋಗಳು",

        contactTitle: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
        ownerContact: "ಮಾಲೀಕರು",
        locationText: "ಗ್ರುಥಿಕ್ ಮೆನ್ಸ್ ಪಾರ್ಲರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",

        timing: "ಸಮಯ: ಬೆಳಿಗ್ಗೆ 7:30 – ರಾತ್ರಿ 9:00",
        holiday: "ಮಂಗಳವಾರ: ರಜೆ",

        map: "ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನೋಡಿ",
        instagram: "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಫಾಲೋ ಮಾಡಿ",

        tagline: "ಸುಂದರವಾಗಿ ಕಾಣಿರಿ. ಆತ್ಮವಿಶ್ವಾಸದಿಂದಿರಿ."

    }

};


// =====================================
// 3. CHANGE WEBSITE LANGUAGE
// =====================================

function changeLanguage(language) {

    // Get selected translations
    const selectedLanguage = translations[language];

    // Update all translated elements
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (selectedLanguage[key] !== undefined) {

            if (key === "heroTitle") {
                element.innerHTML = selectedLanguage[key];
            } else {
                element.textContent = selectedLanguage[key];
            }

        }

    });

    // Update active language button
    languageButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );

    });

    // Update document language
    document.documentElement.lang = language;

    // Apply Kannada font when Kannada is selected
    document.body.classList.toggle("kn", language === "kn");

}


// =====================================
// 4. LANGUAGE BUTTON EVENTS
// =====================================

languageButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedLanguage = this.dataset.lang;

        changeLanguage(selectedLanguage);

    });

});


// =====================================
// 5. MOBILE MENU TOGGLE
// =====================================

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// =====================================
// 6. CLOSE MENU AFTER CLICKING LINK
// =====================================

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


// =====================================
// 7. DEFAULT LANGUAGE
// =====================================

changeLanguage("en");
