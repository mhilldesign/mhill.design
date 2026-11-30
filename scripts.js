function openNavbar() {
  document.querySelector("#navbar").style.width = "100%";
  document.querySelector(".open").style.opacity = "0";
  document.querySelector(".open").style.pointerEvents = "none";
}

function closeNavbar() {
  document.querySelector("#navbar").style.width = "0";
  document.querySelector(".open").style.opacity = "1";
  document.querySelector(".open").style.pointerEvents = "auto";
}