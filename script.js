const API_KEY = "53927374-9863d8190a35ff7dd811dcd1e";
const BASE_URL = "https://pixabay.com/api/";
const gallery = document.querySelector(".gallery");
const loadMoreBtn = document.querySelector(".load-more");
let currentPage = 1;
const IMAGES_PER_PAGE = 12;

loadMoreBtn.addEventListener("click", loadImages);

loadImages();

function loadImages() {
    fetch(`${BASE_URL}?key=${API_KEY}&per_page=${IMAGES_PER_PAGE}&page=${currentPage}&image_type=photo`)
        .then(response => response.json())
        .then(data => {
            renderImages(data.hits);
            currentPage += 1;
        })
        .catch(err => console.log(err));
        
}

function renderImages(images) {
    const markup = images
    .map(img => `<img src="${img.webformatURL}" alt="">`).join('');
    gallery.insertAdjacentHTML('beforeend', markup);
};
