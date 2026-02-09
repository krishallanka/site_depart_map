const departments = [
    { id: 'cic', name: 'CIC', icon: 'fa-network-wired', location: { lat: 16.836744, lng: 81.518915 } },
    { id: 'csd', name: 'CSD', icon: 'fa-bezier-curve', location: { lat: 16.836744, lng: 81.518915 } },
    { id: 'cse', name: 'CSE', icon: 'fa-laptop-code', location: { lat: 16.836744, lng: 81.518915 } },
    { id: 'cst', name: 'CST', icon: 'fa-shield-halved', location: { lat: 16.836744, lng: 81.518915 } },
    { id: 'csm', name: 'CSM', icon: 'fa-brain', location: { lat: 16.836744, lng: 81.518915 } },
    { id: 'aiml', name: 'AIML', icon: 'fa-robot', location: { lat: 16.836103, lng: 81.518611 } },
    { id: 'it', name: 'IT', icon: 'fa-server', location: { lat: 16.836103, lng: 81.518611 } },
    { id: 'ce', name: 'CE', icon: 'fa-building', location: { lat: 16.836436, lng: 81.517915 } },
    { id: 'ece', name: 'ECE', icon: 'fa-microchip', location: { lat: 16.836436, lng: 81.517915 } },
    { id: 'ect', name: 'ECT', icon: 'fa-satellite-dish', location: { lat: 16.836436, lng: 81.517915 } },
    { id: 'diploma', name: 'Diploma', icon: 'fa-graduation-cap', location: { lat: 16.836436, lng: 81.517915 } },
    { id: 'eee', name: 'EEE', icon: 'fa-bolt', location: { lat: 16.836405, lng: 81.517250 } },
    { id: 'mba', name: 'MBA', icon: 'fa-briefcase', location: { lat: 16.836405, lng: 81.517250 } },
    { id: 'auditorium', name: 'Central Auditorium', icon: 'fa-music', location: { lat: 16.83663, lng: 81.51745 } },
    { id: 'ash', name: 'AS & H', icon: 'fa-flask', location: { lat: 16.836436, lng: 81.517915 } },
    { id: 'mech', name: 'Mech', icon: 'fa-gears', location: { lat: 16.836436, lng: 81.517915 } }
];

// --- Map Initialization (Leaflet) ---
let map;
let marker;

function initMap() {
    // Default location (Tadepalligudem)
    const festLocation = { lat: 16.8365, lng: 81.5180 };

    // Initialize Leaflet Map
    map = L.map('map').setView([festLocation.lat, festLocation.lng], 17);

    // Standard OpenStreetMap Tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    // Custom Icon for Fest Location
    const festIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-gold.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });

    marker = L.marker([festLocation.lat, festLocation.lng], { icon: festIcon }).addTo(map)
        .bindPopup("<b>Fest Location</b><br>Welcome to CIC NEXUS!").openPopup();
}

// --- Dynamic Content Generation ---

const deptGrid = document.getElementById('dept-grid');
const currentLocationBtn = document.getElementById('current-location-btn');

// Render Department Cards
function renderDepartments() {
    deptGrid.innerHTML = departments.map(dept => `
        <div class="dept-card" onclick="navigateToDepartment('${dept.id}')">
            <i class="fas ${dept.icon} dept-icon"></i>
            <span class="dept-name">${dept.name}</span>
        </div>
    `).join('');
}

// Global variables
let userPosition = null;
let routingControl = null;

// Navigate to Department Function
window.navigateToDepartment = function (deptId) {
    if (!userPosition) {
        alert("Waiting for your location... Please allow geolocation.");
        showCurrentLocation();
        return;
    }

    const dept = departments.find(d => d.id === deptId);
    if (!dept) return;

    if (routingControl) {
        map.removeControl(routingControl);
    }

    routingControl = L.Routing.control({
        waypoints: [
            L.latLng(userPosition.lat, userPosition.lng),
            L.latLng(dept.location.lat, dept.location.lng)
        ],
        routeWhileDragging: false,
        draggableWaypoints: false,
        lineOptions: {
            styles: [{ color: '#00d2d3', opacity: 0.8, weight: 6 }]
        },
        createMarker: function (i, wp, nWps) {
            if (i === 0) return null;
            if (i === nWps - 1) {
                return L.marker(wp.latLng, {
                    icon: L.icon({
                        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
                        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                        iconSize: [25, 41],
                        iconAnchor: [12, 41],
                        popupAnchor: [1, -34],
                        shadowSize: [41, 41]
                    })
                }).bindPopup("<b>" + dept.name + "</b> Location");
            }
            return null;
        }
    }).addTo(map);

    alert(`Navigating to ${dept.name}!`);
}

// Current Location Functionality
function showCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                userPosition = { lat, lng };

                if (map) {
                    map.setView([lat, lng], 18);
                    const userIcon = L.divIcon({
                        className: 'aim-marker',
                        html: '<div class="aim-circle"></div>',
                        iconSize: [30, 30],
                        iconAnchor: [15, 15]
                    });

                    L.marker([lat, lng], { icon: userIcon }).addTo(map)
                        .bindPopup("<b>You are here</b>").openPopup();
                }
            },
            (error) => {
                console.warn("Geolocation failed or denied:", error.message);
            }
        );
    } else {
        alert("Error: Your browser doesn't support geolocation.");
    }
}

currentLocationBtn.addEventListener('click', () => {
    showCurrentLocation();
});

// --- Particle Initialization ---
function initParticles() {
    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 4 + 2 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
        particle.style.animationDelay = `-${Math.random() * 20}s`;
        particlesContainer.appendChild(particle);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    renderDepartments();
    initParticles();
    setTimeout(showCurrentLocation, 1000);
});
