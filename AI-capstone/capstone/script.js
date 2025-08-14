let contButton = document.getElementById("contButton");
let container = document.getElementById("container");
let GPT = document.getElementById("imgGPT");

contButton.onclick = function() {
  container.style.display = "flex";
  contButton.style.display = "none";
  GPT.style.display = "none";
};