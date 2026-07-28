const box = document.getElementById("box");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", function(){

        box.style.backgroundColor = this.dataset.color;

    });

});