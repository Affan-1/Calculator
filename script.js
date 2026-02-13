const buttons = document.querySelectorAll(".buttons button");
const result = document.getElementById("result");
const calculation = document.getElementById("calculation");

let expression = "";

buttons.forEach(function(button){
    button.addEventListener("click", function(){

        let value = button.innerText;

        if(value === "AC"){
            expression = "";
            result.innerText = "0";
            calculation.innerText = "";
        }

        else if(value === "⌫"){
            expression = expression.slice(0, -1);
            calculation.innerText = expression;
        }

        else if(value === "="){
            let exp = expression.replace("×", "*").replace("÷", "/");

            let answer = eval(exp);

            result.innerText = answer;
            calculation.innerText = expression;

            expression = answer.toString();
        }

        else{
            expression += value;
            calculation.innerText = expression
        }
    });
});
    
