// Navbar Logic
const menuToggle = document.querySelector("#menuToggle");
const navbarSub = document.querySelector(".navbar-sub");
const overlay = document.querySelector("#overlay");

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  navbarSub.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  navbarSub.classList.remove("active");
  overlay.classList.remove("active");
});

// Navbar Input Field Toggle color White and Black
function showOverlay() {
  document.getElementById("overlay").style.display = "block";
}

function hideOverlay() {
  document.getElementById("overlay").style.display = "none";
}

// Simple Slider with Greater than and less than
// Array of images
var images = [
  "./images folder/pic15.jpg",
  "./images folder/pic16.jpg",
  "./images folder/pic17.jpg",
  "./images folder/pic1.jpg",
];

// Current index
var heroIndex = 0;

// Next image function
function nextImage() {
  if (heroIndex < images.length - 1) {
    heroIndex++;
  } else {
    heroIndex = 0;
  }

  document.getElementById("slider").src = images[heroIndex];
}

// Previous image function
function prevImage() {
  if (heroIndex > 0) {
    heroIndex--;
  } else {
    heroIndex = images.length - 1;
  }
  document.getElementById("slider").src = images[heroIndex];
}

//  Images Color white and black with Clicked
function showCard() {
  document.getElementById("card").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

document.addEventListener("click", function (event) {
  if (!event.target.closest(".nav-signin") && !event.target.closest("#card")) {
    hideCard();
  }
});

// Hide Card Function
function hideCard() {
  document.getElementById("card").style.display = "none";
}

//  <!-- Slider with Scroll Animation 1nd -->

var products = [
  "./images folder/pic34.jpg",
  "./images folder/pic35.jpg",
  "./images folder/pic36.jpg",
  "./images folder/pic37.jpg",
  "./images folder/pic38.jpg",
  "./images folder/pic39.jpg",
  "./images folder/pic40.jpg",
  "./images folder/pic41.jpg",
  "./images folder/pic42.jpg",
  "./images folder/pic43.jpg",
  "./images folder/pic44.jpg",
  "./images folder/pic45.jpg",
  "./images folder/pic46.jpg",
  "./images folder/pic47.jpg",
  "./images folder/pic48.jpg",
  "./images folder/pic49.jpg",
  "./images folder/pic50.jpg",
  "./images folder/pic51.jpg",
  "./images folder/pic52.jpg",
  "./images folder/pic53.jpg",
];

// ELEMENTS

var track = document.getElementById("sliderTrack");
var nextBtn = document.getElementById("nextBtn");
var prevBtn = document.getElementById("prevBtn");
var progressBar = document.getElementById("progressBar");

// LOOP

for (var i = 0; i < products.length; i++) {
  track.innerHTML += `
    <img src="${products[i]}">
  `;
}

var productIndex = 0;

// MAX SLIDES

function getMaxIndex() {
  return 2;
}

function nextSlide() {
  if (productIndex < getMaxIndex()) {
    productIndex++;
  }

  updateSlider();
}

function prevSlide() {
  if (productIndex > 0) {
    productIndex--;
  }

  updateSlider();
}

// UPDATE

function updateSlider() {
  var sliderWidth = document.querySelector(".slider-wrapper").clientWidth;
  var maxMove = track.scrollWidth - sliderWidth;
  var totalSlides = getMaxIndex();
  var move = (maxMove / totalSlides) * productIndex;

  track.style.transform = `translateX(-${move}px)`;

  // BUTTON STATES

  if (productIndex == 0) {
    prevBtn.classList.add("disabled");
  } else {
    prevBtn.classList.remove("disabled");
  }

  if (productIndex == totalSlides) {
    nextBtn.classList.add("disabled");
  } else {
    nextBtn.classList.remove("disabled");
  }

  // PROGRESS BAR

  var percent = (productIndex / totalSlides) * 70;

  progressBar.style.width = "30%";
  progressBar.style.marginLeft = percent + "%";
}

window.addEventListener("resize", updateSlider);

updateSlider();

// <!-- Slider with Scroll Animation 2nd

var products2 = [
  "./images folder/pic54.jpg",
  "./images folder/pic55.jpg",
  "./images folder/pic56.jpg",
  "./images folder/pic57.jpg",
  "./images folder/pic58.jpg",
  "./images folder/pic59.jpg",
  "./images folder/pic60.jpg",
  "./images folder/pic61.jpg",
  "./images folder/pic62.jpg",
  "./images folder/pic63.jpg",
  "./images folder/pic64.jpg",
  "./images folder/pic65.jpg",
  "./images folder/pic66.jpg",
  "./images folder/pic67.jpg",
  "./images folder/pic68.jpg",
  "./images folder/pic69.jpg",
  "./images folder/pic70.jpg",
  "./images folder/pic71.jpg",
  "./images folder/pic73.jpg",
  "./images folder/pic74.jpg",
];

// ELEMENTS

var track2 = document.getElementById("sliderTrack2");
var nextBtn2 = document.getElementById("nextBtn2");
var prevBtn2 = document.getElementById("prevBtn2");
var progressBar2 = document.getElementById("progressBar2");

// LOOP

for (var i = 0; i < products2.length; i++) {
  track2.innerHTML += `
    <img src="${products2[i]}">
  `;
}

var productIndex2 = 0;

function getMaxIndex2() {
  return 2;
}

function nextSlide2() {
  if (productIndex2 < getMaxIndex2()) {
    productIndex2++;
  }

  updateSlider2();
}

function prevSlide2() {
  if (productIndex2 > 0) {
    productIndex2--;
  }

  updateSlider2();
}

// UPDATE

function updateSlider2() {
  var sliderWidth = document.querySelectorAll(".slider-wrapper")[1].clientWidth;
  var maxMove = track2.scrollWidth - sliderWidth;
  var totalSlides = getMaxIndex2();
  var move = (maxMove / totalSlides) * productIndex2;

  track2.style.transform = `translateX(-${move}px)`;

  // BUTTONS

  if (productIndex2 == 0) {
    prevBtn2.classList.add("disabled");
  } else {
    prevBtn2.classList.remove("disabled");
  }

  if (productIndex2 == totalSlides) {
    nextBtn2.classList.add("disabled");
  } else {
    nextBtn2.classList.remove("disabled");
  }

  // PROGRESS BAR

  var percent2 = (productIndex2 / totalSlides) * 70;

  progressBar2.style.width = "30%";
  progressBar2.style.marginLeft = percent2 + "%";
}

window.addEventListener("resize", updateSlider2);

updateSlider2();

// <!-- Slider with Scroll Animation 3rd
var products3 = [
  "./images folder/pic91.jpg",
  "./images folder/pic92.jpg",
  "./images folder/pic93.jpg",
  "./images folder/pic94.jpg",
  "./images folder/pic95.jpg",
  "./images folder/pic96.jpg",
  "./images folder/pic97.jpg",
  "./images folder/pic98.jpg",
  "./images folder/pic99.jpg",
  "./images folder/pic100.jpg",
  "./images folder/pic101.jpg",
  "./images folder/pic102.jpg",
  "./images folder/pic103.jpg",
  "./images folder/pic104.jpg",
  "./images folder/pic105.jpg",
  "./images folder/pic106.jpg",
  "./images folder/pic107.jpg",
  "./images folder/pic108.jpg",
  "./images folder/pic109.jpg",
  "./images folder/pic110.jpg",
  "./images folder/pic111.jpg",
];

// ELEMENTS

var track3 = document.getElementById("sliderTrack3");
var nextBtn3 = document.getElementById("nextBtn3");
var prevBtn3 = document.getElementById("prevBtn3");
var progressBar3 = document.getElementById("progressBar3");

// LOOP

for (var i = 0; i < products3.length; i++) {
  track3.innerHTML += `
    <img src="${products3[i]}">
  `;
}

var productIndex3 = 0;

function getMaxIndex3() {
  return 2;
}

function nextSlide3() {
  if (productIndex3 < getMaxIndex3()) {
    productIndex3++;
  }

  updateSlider3();
}

function prevSlide3() {
  if (productIndex3 > 0) {
    productIndex3--;
  }

  updateSlider3();
}

// UPDATE

function updateSlider3() {
  var sliderWidth = document.querySelectorAll(".slider-wrapper")[2].clientWidth;
  var maxMove = track3.scrollWidth - sliderWidth;
  var totalSlides = getMaxIndex3();
  var move = (maxMove / totalSlides) * productIndex3;

  track3.style.transform = `translateX(-${move}px)`;

  // BUTTONS

  if (productIndex3 == 0) {
    prevBtn3.classList.add("disabled");
  } else {
    prevBtn3.classList.remove("disabled");
  }

  if (productIndex3 == totalSlides) {
    nextBtn3.classList.add("disabled");
  } else {
    nextBtn3.classList.remove("disabled");
  }

  // PROGRESS BAR

  var percent3 = (productIndex3 / totalSlides) * 70;

  progressBar3.style.width = "30%";
  progressBar3.style.marginLeft = percent3 + "%";
}

window.addEventListener("resize", updateSlider3);

updateSlider3();

// <!-- Slider with Scroll Animation 4th
var products4 = [
  "./images folder/pic112.jpg",
  "./images folder/pic113.jpg",
  "./images folder/pic114.jpg",
  "./images folder/pic115.jpg",
  "./images folder/pic116.jpg",
  "./images folder/pic117.jpg",
  "./images folder/pic118.jpg",
  "./images folder/pic119.jpg",
  "./images folder/pic120.jpg",
  "./images folder/pic121.jpg",
  "./images folder/pic122.jpg",
  "./images folder/pic123.jpg",
  "./images folder/pic124.jpg",
  "./images folder/pic125.jpg",
  "./images folder/pic126.jpg",
  "./images folder/pic127.jpg",
  "./images folder/pic128.jpg",
  "./images folder/pic129.jpg",
  "./images folder/pic130.jpg",
  "./images folder/pic131.jpg",
  "./images folder/pic132.jpg",
];

// ELEMENTS

var track4 = document.getElementById("sliderTrack4");
var nextBtn4 = document.getElementById("nextBtn4");
var prevBtn4 = document.getElementById("prevBtn4");
var progressBar4 = document.getElementById("progressBar4");

// LOOP

for (var i = 0; i < products4.length; i++) {
  track4.innerHTML += `
    <img src="${products4[i]}">
  `;
}

var productIndex4 = 0;

function getMaxIndex4() {
  return 2;
}

function nextSlide4() {
  if (productIndex4 < getMaxIndex4()) {
    productIndex4++;
  }

  updateSlider4();
}

function prevSlide4() {
  if (productIndex4 > 0) {
    productIndex4--;
  }

  updateSlider4();
}

// UPDATE

function updateSlider4() {
  var sliderWidth = document.querySelectorAll(".slider-wrapper")[3].clientWidth;
  var maxMove = track4.scrollWidth - sliderWidth;
  var totalSlides = getMaxIndex4();
  var move = (maxMove / totalSlides) * productIndex4;

  track4.style.transform = `translateX(-${move}px)`;

  // BUTTONS

  if (productIndex4 == 0) {
    prevBtn4.classList.add("disabled");
  } else {
    prevBtn4.classList.remove("disabled");
  }

  if (productIndex4 == totalSlides) {
    nextBtn4.classList.add("disabled");
  } else {
    nextBtn4.classList.remove("disabled");
  }

  // PROGRESS BAR

  var percent4 = (productIndex4 / totalSlides) * 70;

  progressBar4.style.width = "30%";

  progressBar4.style.marginLeft = percent4 + "%";
}

window.addEventListener("resize", updateSlider4);

updateSlider4();

// <!-- Slider with Scroll Animation 5th
var products5 = [
  "./images folder/pic149.jpg",
  "./images folder/pic150.jpg",
  "./images folder/pic151.jpg",
  "./images folder/pic152.jpg",
  "./images folder/pic153.jpg",
  "./images folder/pic154.jpg",
  "./images folder/pic155.jpg",
  "./images folder/pic156.jpg",
  "./images folder/pic157.jpg",
  "./images folder/pic158.jpg",
  "./images folder/pic159.jpg",
  "./images folder/pic160.jpg",
  "./images folder/pic161.jpg",
  "./images folder/pic162.jpg",
  "./images folder/pic163.jpg",
  "./images folder/pic164.jpg",
  "./images folder/pic165.jpg",
  "./images folder/pic166.jpg",
  "./images folder/pic167.jpg",
  "./images folder/pic168.jpg",
  "./images folder/pic169.jpg",
];

// ELEMENTS

var track5 = document.getElementById("sliderTrack5");
var nextBtn5 = document.getElementById("nextBtn5");
var prevBtn5 = document.getElementById("prevBtn5");
var progressBar5 = document.getElementById("progressBar5");

// LOOP

for (var i = 0; i < products5.length; i++) {
  track5.innerHTML += `
    <img src="${products5[i]}">
  `;
}

var productIndex5 = 0;

function getMaxIndex5() {
  return 2;
}

function nextSlide5() {
  if (productIndex5 < getMaxIndex5()) {
    productIndex5++;
  }

  updateSlider5();
}

function prevSlide5() {
  if (productIndex5 > 0) {
    productIndex5--;
  }

  updateSlider5();
}

// UPDATE

function updateSlider5() {
  var sliderWidth = document.querySelectorAll(".slider-wrapper")[4].clientWidth;
  var maxMove = track5.scrollWidth - sliderWidth;
  var totalSlides = getMaxIndex5();
  var move = (maxMove / totalSlides) * productIndex5;

  track5.style.transform = `translateX(-${move}px)`;

  // BUTTONS

  if (productIndex5 == 0) {
    prevBtn5.classList.add("disabled");
  } else {
    prevBtn5.classList.remove("disabled");
  }

  if (productIndex5 == totalSlides) {
    nextBtn5.classList.add("disabled");
  } else {
    nextBtn5.classList.remove("disabled");
  }

  // PROGRESS BAR

  var percent5 = (productIndex5 / totalSlides) * 70;

  progressBar5.style.width = "30%";

  progressBar5.style.marginLeft = percent5 + "%";
}

window.addEventListener("resize", updateSlider5);

updateSlider5();

// <!-- Slider with Scroll Animation 6th
var products6 = [
  "./images folder/pic186.jpg",
  "./images folder/pic187.jpg",
  "./images folder/pic188.jpg",
  "./images folder/pic189.jpg",
  "./images folder/pic190.jpg",
  "./images folder/pic191.jpg",
  "./images folder/pic192.jpg",
  "./images folder/pic193.jpg",
  "./images folder/pic194.jpg",
  "./images folder/pic195.jpg",
  "./images folder/pic196.jpg",
  "./images folder/pic197.jpg",
  "./images folder/pic198.jpg",
  "./images folder/pic199.jpg",
  "./images folder/pic200.jpg",
  "./images folder/pic201.jpg",
  "./images folder/pic202.jpg",
  "./images folder/pic203.jpg",
  "./images folder/pic204.jpg",
  "./images folder/pic205.jpg",
  "./images folder/pic206.jpg",
];

// ELEMENTS

var track6 = document.getElementById("sliderTrack6");
var nextBtn6 = document.getElementById("nextBtn6");
var prevBtn6 = document.getElementById("prevBtn6");
var progressBar6 = document.getElementById("progressBar6");

// LOOP

for (var i = 0; i < products6.length; i++) {
  track6.innerHTML += `
    <img src="${products6[i]}">
  `;
}

var productIndex6 = 0;

function getMaxIndex6() {
  return 2;
}

function nextSlide6() {
  if (productIndex6 < getMaxIndex6()) {
    productIndex6++;
  }

  updateSlider6();
}

function prevSlide6() {
  if (productIndex6 > 0) {
    productIndex6--;
  }

  updateSlider6();
}

// UPDATE

function updateSlider6() {
  var sliderWidth = document.querySelectorAll(".slider-wrapper")[5].clientWidth;
  var maxMove = track6.scrollWidth - sliderWidth;
  var totalSlides = getMaxIndex6();
  var move = (maxMove / totalSlides) * productIndex6;

  track6.style.transform = `translateX(-${move}px)`;

  // BUTTONS

  if (productIndex6 == 0) {
    prevBtn6.classList.add("disabled");
  } else {
    prevBtn6.classList.remove("disabled");
  }

  if (productIndex6 == totalSlides) {
    nextBtn6.classList.add("disabled");
  } else {
    nextBtn6.classList.remove("disabled");
  }

  // PROGRESS BAR

  var percent6 = (productIndex6 / totalSlides) * 70;

  progressBar6.style.width = "30%";

  progressBar6.style.marginLeft = percent6 + "%";
}

window.addEventListener("resize", updateSlider6);

updateSlider6();
