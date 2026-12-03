

const add = a => {
	return b => {
		return a + b;
	};
};
console.log(add(3)(4));

const addWithOffset = add(3);
console.log(addWithOffset(5));