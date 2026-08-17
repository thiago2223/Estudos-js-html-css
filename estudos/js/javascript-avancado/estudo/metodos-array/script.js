let arr = [1, 2, 3, 4, 5];
console.log(arr.length);
//adicionar elementos - push
arr.push(6);
console.log(arr);
//tirar elemento - pop
arr.pop();
console.log(arr);
//adicionar um elemento no inicio do array - unshift
arr.unshift(0);
arr.unshift('teste');
console.log(arr);
//shift - tira do inicio
arr.shift();
console.log(arr);
//acessar o ultimo elemento
console.log(arr[arr.length - 1]);
// isArray
console.log(Array.isArray(arr));
//splice
arr.splice(2, 0, 44);
console.log(arr);
arr.splice(4, 1);
console.log(arr);
console.log(arr.indexOf(5));
//join
let arr2 = ['o', 'rato', 'roeu', 'a', 'roupa', 'do', 'rei', 'de', 'roma'];
console.log(arr2.join(' '));
//inverter os elementos de ordem - reverse
arr2.reverse();
console.log(arr2.join(' '))