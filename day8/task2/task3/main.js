var images = [
  "/task2/task3/image/image1.jpg",
  "/task2/task3/image/image2.jpg",
  "/task2/task3/image/image3.jpg",
  "/task2/task3/image/image4.jpg"
];

var currentIndex = 0;
var slideshowInterval;

var galleryImage = document.getElementById("galleryImage");

function showImage(index) {
  galleryImage.src = images[index];
}

function showNext() {
  if (currentIndex < images.length - 1) {
    currentIndex++;
    showImage(currentIndex);
  }
}

function showPrevious() {
  if (currentIndex > 0) {
    currentIndex--;
    showImage(currentIndex);
  }
}

function startSlideshow() {
  stopSlideshow(); 
  slideshowInterval = setInterval(function () {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }, 2000);
  // stopSlides();
}

function stopSlideshow() {
  clearInterval(slideshowInterval);
}
