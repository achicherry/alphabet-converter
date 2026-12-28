function convertAlphabet() {

    let startValue = document.getElementById("startValue").value;

    let alphabet = document.getElementById("alphabet").value;

    alphabet = alphabet.toUpperCase();

    if (startValue === "" || Number(startValue) < 1) {
        alert("Please enter a valid starting value!");
        return;
    }

    if (!/^[A-Z]$/.test(alphabet)) {
        alert("Please enter only one alphabet (A-Z)!");
        return;
    }

    let alphabetPosition = alphabet.charCodeAt(0) - 64;

    let result = Number(startValue) + alphabetPosition - 1;

    document.getElementById("result").innerText = result;
}


function clearFields() {

    document.getElementById("startValue").value = 29;

    document.getElementById("alphabet").value = "";

    document.getElementById("result").innerText = "Your result will appear here";

}