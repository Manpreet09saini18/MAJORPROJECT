mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 11,
});

// Zoom buttons
map.addControl(new mapboxgl.NavigationControl());

// Popup
const popup = new mapboxgl.Popup({
    offset: 25,
    closeButton: false,
    closeOnClick: false,
})
.setHTML(`
    <div>
        <h6>${listingTitle}</h6>
        <p>📍 ${listingLocation}</p>
    </div>
`);

// Marker
new mapboxgl.Marker({
    color: "#FF385C",
})
.setLngLat(coordinates)
.setPopup(popup)
.addTo(map);

// Open popup automatically
popup.addTo(map);