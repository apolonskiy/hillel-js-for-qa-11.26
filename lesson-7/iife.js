

(function(someArg) {
    const message = "Це локальна змінна";
    console.log(message, someArg);
})('This is real arg');

// console.log(message); // error