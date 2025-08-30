function symmetricDifference(arr1: number[], arr2: number[]): number[] {
  return [
    ...arr1.filter((x) => !arr2.includes(x)),
    ...arr2.filter((x) => !arr1.includes(x)),
  ];
}
console.log(symmetricDifference([1, 2, 3], [2, 3, 4])); // [1, 4]
