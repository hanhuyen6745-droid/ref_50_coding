function mergeArrays(arr1: any[], arr2: any[]): any[] {
  return [...arr1, ...arr2];
}
console.log(mergeArrays([1, 2], [3, 4])); // [1, 2, 3, 4]
