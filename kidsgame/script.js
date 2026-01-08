const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const increment5Btn = document.getElementById("increment5Btn");
const decrement5Btn = document.getElementById("decrement5Btn");
const result = document.getElementById("result");
const reset = document.getElementById("reset");
let counter = 0;
incrementBtn.addEventListener("click", function () {
  //   console.log("clicking");
  counter++;
  result.textContent = counter;
});

decrementBtn.addEventListener("click", function () {
  if (counter > 0) {
    counter--;
  }
  result.textContent = counter;
});
increment5Btn.addEventListener("click", function () {
  counter = counter + 5;
  result.textContent = counter;
});

decrement5Btn.addEventListener("click", function () {
  if (counter > 4) {
    counter = counter - 5;
  }
  result.textContent = counter;
});

reset.addEventListener("click", function () {
  counter = 0;
  result.textContent = counter;
});
