document.addEventListener("DOMContentLoaded", () => {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    loop: true,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    effect: "slide",
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const polaroidSwiper = new Swiper(".swiper-center", {
    slidesPerView: 3,
    centeredSlides: true,
    loop: true,
    spaceBetween: 10,
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    },
    autoplay: { delay: 3000, disableOnInteraction: false },
  });
});

