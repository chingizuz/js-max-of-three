const form = document.querySelector('.form');
const input1 = document.querySelector('.input1');
const input2 = document.querySelector('.input2');
const input3 = document.querySelector('.input3');
const box = document.querySelector('.box');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  let son1 = Number(input1.value);
  let son2 = Number(input2.value);
  let son3 = Number(input3.value);

  if (!input1.value || !input2.value || !input3.value) {
    box.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
    box.className = "box error";
    return;
  }

  if (son1 === son2 && son2 === son3) {
    box.textContent = "Uchalasi teng!";
    box.className = "box active";
  } else if (son1 > son2 && son1 > son3) {
    box.textContent = "Eng katta son: " + son1;
    box.className = "box active";
  } else if (son2 > son1 && son2 > son3) {
    box.textContent = "Eng katta son: " + son2;
    box.className = "box active";
  } else {
    box.textContent = "Eng katta son: " + son3;
    box.className = "box active";
  }
});
