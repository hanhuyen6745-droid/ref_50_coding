function findMaxJagged(arr: any[]): number {
  return Math.max(
    ...arr.map((item) => (Array.isArray(item) ? findMaxJagged(item) : item))
  );
}
console.log(findMaxJagged([1, [2, 3], [4, [5, 6]]])); // 6
