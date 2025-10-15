var allImages = Array.from(document.querySelectorAll("img"));
var lightContainer = document.getElementById("lightContainer");
var closeSlideIcon = document.getElementById("closeSlideIcon");

var currentImageIndex = 0;

for (var i = 0; i < allImages.length; i++) {
  allImages[i].addEventListener("click", function (e) {
    lightContainer.classList.replace("d-none", "d-flex");

    var currentSrc = e.target.getAttribute("src");
    lightContainer.firstElementChild.style.cssText = `background-image: url(${currentSrc})`;

    // currentImageIndex = allImages.indexOf(e.target);

    currentImageIndex = +e.target.closest(".image-item").dataset.imageIndex;
    console.log(currentImageIndex);
  });
}

function closeSlide() {
  lightContainer.classList.replace("d-flex", "d-none");
}

function slide(step) {
  currentImageIndex = currentImageIndex + step;
  if (currentImageIndex == allImages.length) {
    currentImageIndex = 0;
  } else if (currentImageIndex < 0) {
    currentImageIndex = allImages.length - 1;
  }

  var imgSrc = allImages[currentImageIndex].getAttribute("src");
  lightContainer.firstElementChild.style.cssText = `background-image: url(${imgSrc})`;
}

closeSlideIcon.addEventListener("click", function () {
  closeSlide();
});
closeSlideIcon.nextElementSibling.addEventListener("click", function () {
  slide(1);
});
closeSlideIcon.previousElementSibling.addEventListener("click", function () {
  slide(-1);
});


lightContainer.addEventListener("click" , function(e){

  if (    e.target  == e.currentTarget  ) {
      closeSlide()
  }

}  )


document.addEventListener("keydown", function (e) {
  if (e.key == "ArrowRight") {
    slide(1);
  } else if (e.key == "ArrowLeft") {
    slide(-1);
  } else if (e.key == "Escape") {
    closeSlide();
  }
});
