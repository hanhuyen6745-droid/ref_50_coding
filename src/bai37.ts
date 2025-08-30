function stringToAscii(str: string): number[] {
  return str.split("").map((char) => char.charCodeAt(0));
}
console.log(stringToAscii("abc")); // [97, 98, 99]
