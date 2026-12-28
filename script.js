
console.log("Welcome to Odissi Dance Classes Website!");

function showMoreImages() {

    const extraImages = document.querySelectorAll(".extra-image");

    extraImages.forEach(function(image) {
        image.style.display = "block";
    });

    document.getElementById("viewMoreBtn").style.display = "none";
}
