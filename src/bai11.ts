function averageArray(arr: number[]): number {
  return arr.length ? sumArray(arr) / arr.length : 0;
}
console.log(`Trung bình: ${averageArray(numbers)}`); // 3
