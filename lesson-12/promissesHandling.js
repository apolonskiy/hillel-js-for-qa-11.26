const promiseA = new Promise((resolve) =>
    setTimeout(() => resolve('Hello'), 900),
);
const promiseB = new Promise((_, reject) =>
    setTimeout(() => reject('Promise'), 1000),
);
const promiseC = new Promise((_, reject) =>
    setTimeout(() => reject('All'), 800),
);
console.time('promisesCollection');
// const promisesCollection = Promise.all([promiseA, promiseB, promiseC]);

// promisesCollection
//   .then(x => console.log(x))
//   .catch(err => console.log('ERROR', err))
//   .finally(() => console.timeEnd('promisesCollection'));

// const promisesCollectionSettled = Promise.allSettled([promiseA, promiseB, promiseC]);

// promisesCollectionSettled
//   .then(x => console.log(x))
//   .finally(() => console.timeEnd('promisesCollection'));

// const promiseRace = Promise.race([promiseA, promiseB, promiseC]);

// promiseRace
//   .then(x => console.log(x))
//   .catch(err => console.log('ERROR', err))
//   .finally(() => console.timeEnd('promisesCollection'));

const promiseAny = Promise.any([promiseA, promiseB, promiseC]);

promiseAny
    .then((x) => console.log(x))
    .catch((err) => console.log('ERROR', err))
    .finally(() => console.timeEnd('promisesCollection'));
