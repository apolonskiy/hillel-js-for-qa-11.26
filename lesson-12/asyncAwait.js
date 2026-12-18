


const asyncFn1 = async () => {
        throw new Error('Something went wrong');
//   return 'Hello from asyncFn1';
};

const asyncFn2 = async function() {
    // try{
        console.log('Line 9', await asyncFn1())
    // } catch (error) {
    //     console.error('Caught error:', error);
    // }
  return 'Hello from asyncFn2';
};


console.log(await asyncFn2())

// test('Some test name', async () => {
//     const result = await asyncFn2();
//     console.log(result);
// })