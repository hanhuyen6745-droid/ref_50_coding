function sumCommaString(str: string): number {
  return str.split(",").reduce((sum, num) => sum + parseInt(num.trim()), 0);
}
console.log(sumCommaString("1, 2, 3, 4")); // 10
