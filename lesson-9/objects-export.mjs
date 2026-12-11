




const fn = () => ({name: "John"});
/**
const fn = () => {
    return {name: "John"}
};
*/

// console.log(fn())




export const generateObj = (shouldHaveInnerObject) => ( shouldHaveInnerObject ? {
   name: "John",
   age: 30,
   address: {
    city: "Kyiv",
    street: "Kobylianska",
    postalCode: "01001"
   },
   generateConsole() {
    console.log(this)
   }
} : {   
    name: "John",
   age: 30,
//    generateConsole() {
//     console.log(this)
//    }
});