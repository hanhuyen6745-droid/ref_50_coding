function getColumn(arr: number[][], col: number): number[] {
  return arr.map((row) => row[col]);
}
console.log(
  getColumn(
    [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ],
    1
  )
); // [2, 5, 8]
