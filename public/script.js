// 1. CHANNELS MAP BOOT LOADER INITIALIZATION (Centered View coordinates on Baringo Region)
const map = L.map('map').setView([0.491, 35.743], 9);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Storage array matrix maintaining map pointer instances for dynamic quick filtering execution
let allMarkersData = [];

// 2. DICTIONARY MATRIX HOLDING GLOBAL DYNAMIC LANGUAGE DIALECT STRINGS
const translations = {
    en: {
        slogan: "Listening to communities. Supporting better decisions.",
        welcomeTitle: "Ngo'Data Baringo",
        welcomeText1: "Use this platform to report drought, water shortages, conflicts, and rainfall updates in your area.",
        welcomeText2: "Your reports help local leaders understand community needs and respond appropriately.",
        conflict: "Conflict",
        conflictText: "Report conflicts affecting your community.",
        water: "Water Shortage",
        waterText: "Tell us about water problems in your area.",
        drought: "Drought",
        droughtText: "Report drought effects affecting livelihoods.",
        rain: "Rainfall",
        rainText: "Share rainfall updates from your location.",
        formTitle: "Submit a Report",
        incident: "What happened?",
        location: "Where did it happen?",
        details: "Tell us more",
        button: "Send Report",
        about: "About Ngo'Data",
        contact: "Contact Us",
        feedTitle: "Latest Community Updates",
        emergencyConflictTitle: "⚠️ Immediate Security Assistance Required?",
        emergencyConflictText: "Call Baringo Toll-Free Emergency Command Hotline: 1554",
        emergencyWaterTitle: "🚰 Direct Water Infrastructure Crisis Line?",
        emergencyWaterText: "Call Baringo Water & Sewerage Department: 053-22290",
        upvoteLabel: "Verify / Me Too",
        successMsg: "Thank you. Your report has been safely received."
    },
    sw: {
        slogan: "Kusikiliza jamii. Kusaidia maamuzi bora.",
        welcomeTitle: "Ngo'Data Baringo",
        welcomeText1: "Tumia mfumo huu kuripoti ukame, uhaba wa maji, migogoro, na taarifa za mvua katika eneo lako.",
        welcomeText2: "Taarifa zako husaidia viongozi wa kienyeji kuelewa mahitaji ya jamii na kuchukua hatua.",
        conflict: "Migogoro",
        conflictText: "Ripoti migogoro inayoadhiri jamii yako.",
        water: "Uhaba wa Maji",
        waterText: "Tuambie kuhusu matatizo ya maji katika eneo lako.",
        drought: "Ukame",
        droughtText: "Ripoti athari za ukame zinazodhuru maisha.",
        rain: "Mvua",
        rainText: "Toa taarifa za mvua kutoka eneo lako.",
        formTitle: "Tuma Taarifa",
        incident: "Ni nini kilifanyika?",
        location: "Kilitokea wapi?",
        details: "Tuambie zaidi",
        button: "Tuma Taarifa",
        about: "Kuhusu Ngo'Data",
        contact: "Mawasiliano Nasi",
        feedTitle: "Taarifa za Hivi Punde za Jamii",
        emergencyConflictTitle: "⚠️ Unahitaji Msaada wa Haraka wa Usalama?",
        emergencyConflictText: "Piga Simu ya Dharura ya Serikali ya Baringo: 1554",
        emergencyWaterTitle: "🚰 Tatizo la Miundombinu ya Maji?",
        emergencyWaterText: "Piga Idara ya Maji Baringo (BARWASCO): 053-22290",
        upvoteLabel: "Thibitisha / Mimi Pia",
        successMsg: "Asante. Taarifa yako imepokelewa salama."
    }
};

// 3. ENGINE ROUTINE DROPPING STANDARD INTERACTIVE PLOT PINS TO CANVAS
function createMapMarker(lat, lng, category, locationText, descriptionText, imageSrc = null) {
    const marker = L.marker([lat, lng]).addTo(map);
    
    // Feature 4 Initialization: Upvote confirmation data model trackers
    let upvoteCount = 0;
    
    // Popup window template generator string containing dynamic nodes
    function generatePopupContent() {
        let content = `<div>
            <strong>${category}</strong> - ${locationText}<br>
            <p style="margin: 5px 0;">${descriptionText}</p>`;
        
        if (imageSrc) {
            content += `<img src="${imageSrc}" class="popup-img" />`;
        }
        
        const currentLang = document.getElementById("language").value;
        const labelText = translations[currentLang].upvoteLabel;
        
        content += `<button class="upvote-btn" onclick="registerUpvote(${allMarkersData.length})">
            👍 <span>${labelText} (${upvoteCount})</span>
        </button></div>`;
        return content;
    }

    marker.bindPopup(generatePopupContent);
    
    // Keep reference values mapped inside structural objects array arrays
    allMarkersData.push({
        markerInstance: marker,
        coords: [lat, lng],
        category: category,
        locationText: locationText,
        descriptionText: descriptionText,
        imageSrc: imageSrc,
        incrementUpvotes: function() {
            upvoteCount++;
            marker.setPopupContent(generatePopupContent());
        }
    });
}

// Global execution wrapper callback listening to dynamically appended bubble click upvotes
window.registerUpvote = function(index) {
    if(allMarkersData[index]) {
        allMarkersData[index].incrementUpvotes();
    }
};

// Generate your baseline community dataset pins array metrics
createMapMarker(0.166, 35.970, "Water Shortage", "Marigat", "Severe water shortages detected inside Mariga pipeline framework.");
createMapMarker(0.491, 35.743, "Rainfall Update", "Kabarnet", "Substantial morning shower rainfall detected scaling upward across local hills.");
createMapMarker(0.950, 35.550, "Conflict", "Tiaty", "Inter-communal cattle tracking dispute incidents logged near borderline perimeter segments.");
createMapMarker(0.220, 35.860, "Drought", "Mogotio", "Extreme crop failure triggers registered affecting family farm holdings.");

// 4. ACTIVE LIVE SYSTEM GEOLOCATION POSITION SYSTEM TRACKER HOOK
let userLat = null;
let userLng = null;

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLat = position.coords.latitude;
            userLng = position.coords.longitude;

            // Instantly transition visual frame focal layer coordinate map center to their space
            map.setView([userLat, userLng], 12);

            const livePin = L.marker([userLat, userLng], {
                icon: L.icon({
                    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    className: 'live-gps-glow' 
                })
            }).addTo(map);
            
            livePin.bindPopup("<b>📍 Live Location Pinpoint Detected</b>").openPopup();

            // Populate coordinates into text container context field elements directly
            const inputLoc = document.getElementById("location-input");
            if (inputLoc) {
                inputLoc.value = `GPS Coordinate: [${userLat.toFixed(4)}, ${userLng.toFixed(4)}]`;
            }
        },
        (error) => {
            console.warn("Geolocation coordinate acquisition skipped or disabled: ", error.message);
        }
    );
}

// 5. FEATURE 2 UI MAP FILTER SELECTION ROUTINE LOGIC LAYER
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        // Toggle highlight class nodes instantly across action bar elements
        document.querySelector(".filter-btn.active").classList.remove("active");
        this.classList.add("active");

        const targetFilter = this.getAttribute("data-filter");

        allMarkersData.forEach(item => {
            // Evaluates category tag match checks to clear or re-add tracking elements
            if (targetFilter === "all" || item.category === targetFilter) {
                item.markerInstance.addTo(map);
            } else {
                map.removeLayer(item.markerInstance);
            }
        });
    });
});

// 6. LANGUAGE MATRIX RENDER CONTROLLER DIALECT ENGINE
function setLanguage(lang) {
    document.getElementById("slogan").textContent = translations[lang].slogan;
    document.getElementById("welcome-title").textContent = translations[lang].welcomeTitle;
    document.getElementById("welcome-text1").textContent = translations[lang].welcomeText1;
    document.getElementById("welcome-text2").textContent = translations[lang].welcomeText2;
    document.getElementById("conflict-title").textContent = translations[lang].conflict;
    document.getElementById("conflict-text").textContent = translations[lang].conflictText;
    document.getElementById("water-title").textContent = translations[lang].water;
    document.getElementById("water-text").textContent = translations[lang].waterText;
    document.getElementById("drought-title").textContent = translations[lang].drought;
    document.getElementById("drought-text").textContent = translations[lang].droughtText;
    document.getElementById("rain-title").textContent = translations[lang].rain;
    document.getElementById("rain-text").textContent = translations[lang].rainText;
    document.getElementById("form-title").textContent = translations[lang].formTitle;
    document.getElementById("incident-label").textContent = translations[lang].incident;
    document.getElementById("location-label").textContent = translations[lang].location;
    document.getElementById("details-label").textContent = translations[lang].details;
    document.getElementById("submit-button").textContent = translations[lang].button;
    document.getElementById("about-title").textContent = translations[lang].about;
    document.getElementById("contact-title").textContent = translations[lang].contact;
    document.getElementById("feed-heading").textContent = translations[lang].feedTitle;
}

document.getElementById("language").addEventListener("change", function() {
    setLanguage(this.value);
    manageEmergencyAlertBox(); // Recalculates visible translation contents instantly inside text nodes
});

setLanguage("en"); // Sets initial page fallback framework setup context arrays directly

// 7. FEATURE 5 AUTOMATED EMERGENCY CONTROLLER ACTION PANEL ALERT SWITCHER
const incidentMenu = document.getElementById("incident-type");
const alertBox = document.getElementById("emergency-contact-box");
const alertHeader = document.getElementById("emergency-title");
const alertDetails = document.getElementById("emergency-details");

function manageEmergencyAlertBox() {
    const selectionValue = incidentMenu.value;
    const langKey = document.getElementById("language").value;

    if (selectionValue === "Conflict") {
        alertHeader.textContent = translations[langKey].emergencyConflictTitle;
        alertDetails.textContent = translations[langKey].emergencyConflictText;
        alertBox.style.display = "block";
    } else if (selectionValue === "Water Shortage") {
        alertHeader.textContent = translations[langKey].emergencyWaterTitle;
        alertDetails.textContent = translations[langKey].emergencyWaterText;
        alertBox.style.display = "block";
    } else {
        alertBox.style.display = "none";
    }
}
incidentMenu.addEventListener("change", manageEmergencyAlertBox);

// 8. FORM MANIFEST DISPATCH SUBMISSION CONTROLLER ENGINE LAYER
const reportFormElement = document.getElementById("reportForm");
const activityFeedContainer = document.getElementById("recent-reports-feed");

reportFormElement.addEventListener("submit", function(event) {
    event.preventDefault();

    const selectedType = incidentMenu.value;
    const locationString = document.getElementById("location-input").value;
    const narrativeString = document.getElementById("details-input").value;
    const imageFileInput = document.getElementById("photo-input");

    let visualObjectUrl = null;

    // Feature 1 Execution: Extract image file context strings safely 
    if (imageFileInput.files && imageFileInput.files[0]) {
        visualObjectUrl = URL.createObjectURL(imageFileInput.files[0]);
    }

    // Set map pinpoint tracking variables (default map center fallback if GPS skipped)
    const targetLatitude = userLat ? userLat + (Math.random() - 0.5) * 0.02 : 0.491 + (Math.random() - 0.5) * 0.1;
    const targetLongitude = userLng ? userLng + (Math.random() - 0.5) * 0.02 : 35.743 + (Math.random() - 0.5) * 0.1;

    // Direct registration parameters injected straight into running map layer coordinates system
    createMapMarker(targetLatitude, targetLongitude, selectedType, locationString, narrativeString, visualObjectUrl);

    // Feature 3 Execution: Inject item block arrays right inside layout activities feed container box module
    const logItemBlock = document.createElement("div");
    logItemBlock.className = "feed-item";
    logItemBlock.innerHTML = `<strong>🟢 [${selectedType}]</strong> - <b>${locationString}</b>: "${narrativeString}"`;
    
    if (visualObjectUrl) {
        logItemBlock.innerHTML += `<br><img src="${visualObjectUrl}" style="width:70px; height:auto; margin-top:5px; border-radius:3px;" />`;
    }
    
    // Prepend entry point to feed to maintain top ranking
    activityFeedContainer.insertBefore(logItemBlock, activityFeedContainer.firstChild);

    // Dispatch status alert notifications
    const globalLang = document.getElementById("language").value;
    const messageNotificationContainer = document.getElementById("success-message");
    messageNotificationContainer.textContent = translations[globalLang].successMsg;
    messageNotificationContainer.style.color = "#1B5E20";
    messageNotificationContainer.style.fontWeight = "bold";

    this.reset();
    alertBox.style.display = "none";
});

// 9. BACK TO TOP SCROLL WINDOW POSITION DISPATCH MONITOR
const scrollFloatButton = document.getElementById("backToTop");

window.onscroll = function() {
    if (document.body.scrollTop > 320 || document.documentElement.scrollTop > 320) {
        scrollFloatButton.style.display = "block";
    } else {
        scrollFloatButton.style.display = "none";
    }
};

scrollFloatButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});