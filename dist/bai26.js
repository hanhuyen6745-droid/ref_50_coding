"use strict";
function difference(arr1, arr2) {
    return arr1.filter(x => !arr2.includes(x));
}
console.log(difference([1, 2, 3], [2, 3, 4])); // [1]
