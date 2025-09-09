let hea = document.getElementById("hea");
hea.onmouseenter = () => {
    hea.style.color = "gray";
};
hea.onmouseleave = () => {
    hea.style.color = "red";
};
hea.addEventListener("click", ()=>{
  let x =document.querySelector("#hea").cloneNode(true);
})




document.addEventListener("DOMContentLoaded", () => {
  const circle = document.querySelector(".circule");
  const elements = circle.querySelectorAll("span"); // Select all spans
  const colors = ["red", "blue", "green", "purple", "orange", "pink"];
  let index = 0;

  function cycleColors() {
      elements.forEach((el, i) => {
          el.style.background = colors[(index + i) % colors.length];
      });
      index++;
  }

  // Cycle colors when button is clicked
  document.getElementById("cycleColors").addEventListener("click", cycleColors);
});

