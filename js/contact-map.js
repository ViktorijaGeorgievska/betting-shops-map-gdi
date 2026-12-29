// Coordinates of the office (approximate). Must match "center" in contact.html
const LAT = 41.9960;
const LNG = 21.4244;

// 1. Load the class for drawing on the map
const Graphic = await $arcgis.import("@arcgis/core/Graphic.js");

// 2. Find the map and wait until it is ready
const mapElement = document.querySelector("#map");
await mapElement.viewOnReady();

// 3. Where the dot is
const officePoint = {
    type: "point",
    longitude: LNG,
    latitude: LAT
};

// 4. How the dot looks
const orangeDot = {
    type: "simple-marker",
    style: "circle",
    color: "#e8762b",
    size: 11,
    outline: { color: "white", width: 1.5 }
};

// 5. Join the place, the look and the text that opens on click
const officeMarker = new Graphic({
    geometry: officePoint,
    symbol: orangeDot,
    popupTemplate: {
        title: "GDi",
        content: "Sveti Kliment Ohridski Boulevard, Skopje"
    }
});

// 6. Put the dot on the map
mapElement.graphics.add(officeMarker);
