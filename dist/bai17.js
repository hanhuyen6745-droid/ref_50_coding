"use strict";
function sumDigits(n) {
    return n
        .toString()
        .split("")
        .reduce((sum, digit) => sum + parseInt(digit), 0);
}
console.log(`Tổng chữ số 123: ${sumDigits(123)}`); // 6
