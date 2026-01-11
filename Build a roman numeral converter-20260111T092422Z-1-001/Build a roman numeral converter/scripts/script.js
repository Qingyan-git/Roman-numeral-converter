const decimalNumber = document.getElementById("number");
const convertButton = document.getElementById("convert-btn");
const outputContainer = document.getElementById("output");


const verifyInput = () => {
    if (!decimalNumber.value){
        outputContainer.textContent = "Please enter a valid number";
        return;
    } else {
        const decimal = parseInt(decimalNumber.value);
        if (decimal <= 0){
            outputContainer.textContent = "Please enter a number greater than or equal to 1";
            return;
        } else if (decimal >= 4000){
            outputContainer.textContent = "Please enter a number less than or equal to 3999";
            return;
        } else{
            outputContainer.textContent = convertToRoman(decimal);
            return
    }};

};

const convertToRoman = (input) => {
    
    switch (true){
        case input>=1000:
            return "M" + convertToRoman(input-1000);
        case input>=900:
            return "CM" + convertToRoman(input-900);
        case input>=500:
            return "D" + convertToRoman(input-500);
        case input>=400:
            return "CD" + convertToRoman(input-400);
        case input>=100:
            return "C" + convertToRoman(input-100);
        case input>=90:
            return "XC" + convertToRoman(input-90);
        case input>=50:
            return "L" + convertToRoman(input-50);
        case input>=40:
            return "XL" + convertToRoman(input-40);
        case input>=10:
            return "X" + convertToRoman(input-10);
        case input>=9:
            return "IX" + convertToRoman(input-9);
        case input>=5:
            return "V" + convertToRoman(input-5);
        case input>=4:
            return "IV" + convertToRoman(input-4);
        case input>=1:
            return "I" + convertToRoman(input-1);
        default:
            return "";
    }
    
}

convertButton.addEventListener("click",()=>{verifyInput()});

decimalNumber.addEventListener("keydown",(e)=>{
    if (e.key==="Enter"){
        verifyInput();
    }
});