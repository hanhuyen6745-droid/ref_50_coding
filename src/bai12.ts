function getPositiveNumbers(arr: number[]): number[] {
  return arr.filter((num) => num > 0);
}
console.log(getPositiveNumbers([-1, 2, -3, 4, 0, 5])); // [2, 4, 5]
