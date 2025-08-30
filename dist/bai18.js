"use strict";
let primes = [];
let num = 2;
while (primes.length < 100) {
    if (isPrime(num))
        primes.push(num);
    num++;
}
console.log(`100 số nguyên tố đầu tiên: ${primes}`);
