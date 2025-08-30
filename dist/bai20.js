"use strict";
function rotateLeft(arr) {
    if (arr.length <= 1)
        return arr;
    const first = arr.shift();
    arr.push(first);
    return arr;
}
console.log(rotateLeft([1, 2, 3])); // [2, 3, 1]
