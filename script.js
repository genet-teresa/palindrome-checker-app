const number =document.getElementById("input");
const button = document.getElementById("button");
const result = document.getElementById("result");
button.addEventListener("click", () => {
    let n = number.value;
    let isPrime = true;
    if(n <= 1){
        isPrime = false;
    }
    else{
        for(let i = 2; i < n; i++){
            if(n % i === 0){
                isPrime = false;
                break;
            }
        }
    }

    if(isPrime){
        result.textContent = "the number is prime";
    }
    else{
        result.textContent = "the number is not prime and dont enter negative number";
    }
    

});