document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("compareBtn");
  const resultDisplay = document.getElementById("result");

  btn.addEventListener("click", () => {
    const val1 = document.getElementById("num1").value;
    const val2 = document.getElementById("num2").value;

    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);
    if (val1 === "" || val2 === "") {
      resultDisplay.innerText = "?";
      alert("Введите оба числа!");
      return;
    }
    if (n1 > n2) {
      resultDisplay.innerText = ">";
    } else if (n1 < n2) {
      resultDisplay.innerText = "<";
    } else {
      resultDisplay.innerText = "=";
    }
  });
});
