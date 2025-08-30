"use strict";
function getPrimesGreaterThan(n, p) {
    let primes = [];
    let num = n + 1;
    while (primes.length < p) {
        if (isPrime(num))
            primes.push(num);
        num++;
    }
    return primes;
}
console.log(getPrimesGreaterThan(10, 5)); // [11, 13, 17, 19, 23]
