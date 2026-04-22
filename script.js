function runScript() {
    console.log("Starting program...");

    let numbers = [2, 4, 6, 8, 10];

    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    console.log("Total: ", total);
    
    averageCalculation(numbers);
}

function averageCalculation(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
let avg = sum / arr.length;
console.log("Average: ", avg);
}