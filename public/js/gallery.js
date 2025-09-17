// <div id="gallery-overlay">
//     <div>
//         <div class="gallery-overlay-controls">
//             <p id="gallery-map-link">View in map</p>
//             <p id="gallery-close">Close</p>
//         </div>
//         <img id="gallery-overlay-image" src="/public/images/gallery/black_city_1.png" alt="Black city">
//     </div>
//     <div>
//         <h1 id="gallery-overlay-title">BLACK CITY</h1>
//         <sub id="gallery-overlay-sub">by @killerkubi</sub>
//     </div>
// </div>

const galleryOverlay = document.getElementById('gallery-overlay');
const galleryOverlayImage = document.getElementById('gallery-overlay-image');
const galleryOverlayTitle = document.getElementById('gallery-overlay-title');
const galleryOverlaySubtitle = document.getElementById('gallery-overlay-sub');
const galleryOverlayMapLink = document.getElementById('gallery-map-link');

/**
 * Creates a new gallery entry tied to the given image element
 * @param element {Element}
 * @param imageUrl {string}
 * @param title {string}
 * @param author {string}
 * @param mapCoords {string}
 */
const addGalleryEntry = function (element, imageUrl, title, author, mapCoords) {
    element.addEventListener('click', function (event) {
        openOverlay(imageUrl, title, author, mapCoords);
    })
}

/**
 * Initializes the given gallery
 * @param gallery {Element}
 */
const initGallery = function (gallery) {
    for (let entryIndex = 0; entryIndex < gallery.children.length; entryIndex++) {
        const entry = gallery.children[entryIndex];
        const entryImages = entry.getElementsByTagName("img");
        if(entryImages.length > 0) {
            const image = entryImages[0];
            const imageUrl = image.src;
            const title = image.alt;
            const author = image.dataset.author;
            const mapCoords = image.dataset.mapCoords;
            addGalleryEntry(entry, imageUrl, title, author, mapCoords);
        }
    }
}

/**
 * Opens the gallery overlay with the specified info
 * @param imageUrl {string}
 * @param title {string}
 * @param author {string}
 * @param mapCoords {string}
 */
const openOverlay = function (imageUrl, title, author, mapCoords) {
    galleryOverlayImage.src = imageUrl;
    galleryOverlayImage.alt = title;
    galleryOverlayTitle.innerText = title;
    if(author) {
        galleryOverlaySubtitle.innerText = "by @"+author;
    } else {
        galleryOverlaySubtitle.innerText = "";
    }
    if(mapCoords) {
        galleryOverlayMapLink.href = "https://map.insulavoxum.com/#"+mapCoords;
        galleryOverlayMapLink.style.display = null;
    } else {
        galleryOverlayMapLink.href = "#";
        galleryOverlayMapLink.style.display = "none";
    }

    galleryOverlay.classList.remove("hidden");
}

/**
 * Closes the gallery overlay
 */
const closeOverlay = function () {
    galleryOverlay.classList.add("hidden");
}

const galleryElements = document.getElementsByClassName("gallery");
for (let galleryElementIndex = 0; galleryElementIndex < galleryElements.length; galleryElementIndex++) {
    initGallery(galleryElements[galleryElementIndex]);
}

galleryOverlay.addEventListener('click', function (event) {
    if(event.target === galleryOverlay) {
        closeOverlay();
    }
})

document.getElementById("gallery-close").addEventListener("click", function (event) {
    closeOverlay();
})
