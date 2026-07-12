let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {

        if (btn.innerText == "AC")
            display.value = "";

        else if (btn.innerText == "=")
            display.value = eval(display.value);

        else
            display.value += btn.innerText;

    });
});