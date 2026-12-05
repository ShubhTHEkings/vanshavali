const mapHost = document.getElementById("migrationMap");
const routeLegend = document.getElementById("routeLegend");

if (mapHost && typeof L !== "undefined") {
  const routePoints = [
    { name: "Kashi (Varanasi)", lat: 25.3176, lng: 82.9739 },
    { name: "Ujjain", lat: 23.1765, lng: 75.7885 },
    { name: "Bhimashankar", lat: 19.0728, lng: 73.5467 },
    { name: "Devgiri / Daulatabad", lat: 19.9435, lng: 75.2138 },
    { name: "Paithan", lat: 19.4751, lng: 75.3856 },
    { name: "Kulsambri (approx)", lat: 20.0, lng: 74.9 },
    { name: "Virgaon (approx)", lat: 20.27, lng: 74.37 },
    { name: "Diguad / Dugaon (approx)", lat: 20.26, lng: 74.1 },
    { name: "Tisgaon, Chandwad", lat: 20.3269, lng: 74.2448 }
  ];

  const map = L.map("migrationMap", {
    zoomControl: true,
    scrollWheelZoom: false
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const latlngs = routePoints.map((p) => [p.lat, p.lng]);
  const routeLine = L.polyline(latlngs, {
    color: "#a44414",
    weight: 4,
    opacity: 0.85
  }).addTo(map);

  routePoints.forEach((point, index) => {
    const marker = L.circleMarker([point.lat, point.lng], {
      radius: index === routePoints.length - 1 ? 8 : 6,
      color: "#6a2d0f",
      fillColor: index === routePoints.length - 1 ? "#5b8f35" : "#d56f26",
      fillOpacity: 0.95,
      weight: 2
    }).addTo(map);

    marker.bindPopup(`<b>${index + 1}. ${point.name}</b>`);

    if (routeLegend) {
      const badge = document.createElement("div");
      badge.className = "route-stop";
      badge.innerHTML = `<b>${index + 1}</b> ${point.name}`;
      routeLegend.appendChild(badge);
    }
  });

  map.fitBounds(routeLine.getBounds(), { padding: [25, 25] });
}
