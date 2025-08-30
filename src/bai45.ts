function sumJaggedArray(arr: any[]): number {
  return arr.reduce(
    (sum, item) => sum + (Array.isArray(item) ? sumJaggedArray(item) : item),
    0
  );
}
console.log(sumJaggedArray([1, [2, 3], [4, [5, 6]]])); // 21
