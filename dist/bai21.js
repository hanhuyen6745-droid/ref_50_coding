"use strict";
function rotateRight(arr) {
    if (arr.length <= 1)
        return arr;
    const last = arr.pop();
    arr.unshift(last);
    return arr;
}
console.log(rotateRight([1, 2, 3])); // [3, 1, 2]
