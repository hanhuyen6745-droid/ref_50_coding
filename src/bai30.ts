function addLargeNumbers(a: string, b: string): string {
  let carry = 0;
  let result = "";
  let i = a.length - 1;
  let j = b.length - 1;
  while (i >= 0 || j >= 0 || carry) {
    const x = i >= 0 ? parseInt(a[i--]) : 0;
    const y = j >= 0 ? parseInt(b[j--]) : 0;
    const sum = x + y + carry;
    result = (sum % 10) + result;
    carry = Math.floor(sum / 10);
  }
  return result;
}
console.log(addLargeNumbers("123456789", "987654321")); // "1111111110"
