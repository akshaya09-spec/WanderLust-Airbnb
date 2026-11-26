mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    // style:"mapbox://style/mapbox/dark-v11",
    center: listing.geometry.coordinates,
    zoom: 9
});

// const marker = new mapboxgl.Marker()
//     .setLngLat(listing.geometry.coordinates)
//     .addTo(map);

// const popup = new mapboxgl.Popup({ offset: 25 })
//     .setHTML(
//         `<h4>${listing.title}</h4>
//         <p>Exact location will be provided after booking</p>`
//     );

// marker.setPopup(popup);

const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(listing.geometry.coordinates) //Listing.geometry.coordinates
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`
        )
    )
    .addTo(map);











// console.log("Coordinates:", coordinates);
// console.log("Map Token:", mapToken);

// mapboxgl.accessToken = mapToken;

// const map = new mapboxgl.Map({
//     container: 'map',
//     center: [77.591301, 12.979101],
//     zoom: 9
// });

// const marker = new mapboxgl.Marker()
//     .setLngLat([77.591301, 12.979101])
//     .addTo(map);