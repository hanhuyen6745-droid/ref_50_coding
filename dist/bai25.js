"use strict";
function symmetricDifference(arr1, arr2) {
    return [
        ...arr1.filter((x) => !arr2.includes(x)),
        ...arr2.filter((x) => !arr1.includes(x)),
    ];
}
console.log(symmetricDifference([1, 2, 3], [2, 3, 4])); // [1, 4]
