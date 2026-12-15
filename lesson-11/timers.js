

const someFn = (sec) => {
    console.log(`I executed after ${sec} second`);
}

const timerId = setTimeout(someFn, 2000, 2);
console.log('I executed immediately');

setTimeout(() => {
    console.log('SECOND I executed after 1 seconds');
}, 0);
console.log('I executed immediately again');
// clearTimeout(timerId);


// const intervalId = setInterval(someFn, 1000, '4');
// setTimeout(() => {
//     console.log('I executed after 2 seconds');
// }, 2000);
// clearInterval(intervalId);