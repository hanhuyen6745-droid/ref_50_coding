function deepCopyJagged(arr: any[]): any[] {
  return JSON.parse(JSON.stringify(arr));
}
console.log(deepCopyJagged([1, [2, 3]])); // [1, [2, 3]]
