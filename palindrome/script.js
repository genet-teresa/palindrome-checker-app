
const button = document.getElementById("button");
button.addEventListener("click", () => {
    const input = document.getElementById("input").value;
    const result = document.getElementById("result");
    if (input){
        const norm = input.replace(/[^a-zA-z0-9]/g, "").toLowerCase();
        const rev = norm.split("").reverse().join("");
        
        if(norm === rev) {
            result.textContent = `"${input}" is palindrome!` ;
            result.style.color = "green";
        }
        else {
            result.textContent = `"${input}" is not a palindrome` ;
            result.style.color = "red";
        }
    }
    else {
        result.textContent = "please enter some text.";
        result.style.color = "orange";
            
        }
        
    

});