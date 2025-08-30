let distances: number[] = [];
for (let i = 1; i < primes100.length; i++) {
  distances.push(primes100[i] - primes100[i - 1]);
}
console.log(`Khoảng cách: ${distances}`);
