function changeImage(src, clickedButton) {
  document.getElementById("mainImage").src = src;

  const buttons = document.querySelectorAll("#productGallery button");
  buttons.forEach((button) => {
    const img = button.querySelector("img");
    img.classList.remove("border-amber-500", "opacity-100");
    img.classList.add("border-transparent", "opacity-50");
  });

  const clickedImg = clickedButton.querySelector("img");
  clickedImg.classList.remove("border-transparent", "opacity-50");
  clickedImg.classList.add("border-amber-500", "opacity-100");
}
