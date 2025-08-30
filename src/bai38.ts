function asciiToString(arr: number[]): string {
  return arr.map((code) => String.fromCharCode(code)).join("");
}
console.log(asciiToString([97, 98, 99])); // "abc"
