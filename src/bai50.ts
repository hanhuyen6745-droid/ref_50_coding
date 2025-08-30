function randomUniqueArray(n: number): number[] {
  let arr = Array.from({ length: n }, (_, i) => i + 1);
  return shuffleArray(arr);
}
console.log(randomUniqueArray(5)); // [3, 1, 4, 2, 5] (ngẫu nhiên)
