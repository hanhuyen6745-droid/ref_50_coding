function sumArray(arr: number[]): number {
    return arr.reduce((sum, num) => sum + num, 0);
}
const numbers = [1, 2, 3, 4, 5];
console.log(`Tổng mảng: ${sumArray(numbers)}`); // 15