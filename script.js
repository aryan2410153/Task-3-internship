let display = document.getElementById('display');
let buttons = document.querySelectorAll('.buttons button');
let currentInput = "";

buttons.forEach(button => {
  button.addEventListener('click', () => {
    let value = button.textContent;

    if (value === 'C') {
      currentInput = "";
      display.value = "0";
    } 
    else if (value === '=') {
      try {
        display.value = eval(currentInput);
        currentInput = display.value;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } 
    else {
      // Allow only numbers, +, -, and .
      if (/^[0-9+\-\.]$/.test(value)) {
        currentInput += value;
        display.value = currentInput;
      }
    }
  });
});
