/* eslint no-unused-vars: "error" */

/* eslint-disable no-unused-vars */
const undef = 'some string';
/* eslint-enable no-unused-vars */

const promise = (decider) =>
    new Promise((resolve, reject) => {
        if (decider) {
            resolve('Promise resolved');
        } else {
            reject('Promise rejected');
        }
    });

const promiseResolsver = promise(false);
// const promiseRejecter = promise(false);
// promiseRejecter
//     .then(res => console.log(res))
//     .catch(err => console.log('ERROR',err))
// console.log(promiseResolsver);
promiseResolsver
    .then((res) => `This is returned value: ${res}`)
    .then(console.log)
    .catch((err) => console.log(err))
    .finally(() => console.log('Promise settled'));
console.log('qwe');
