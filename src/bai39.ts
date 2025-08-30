function caesarCipher(str: string, shift: number): string {
  return str
    .split("")
    .map((char) => {
      let code = char.charCodeAt(0);
      if (char.match(/[a-z]/))
        return String.fromCharCode(((code - 97 + shift) % 26) + 97);
      if (char.match(/[A-Z]/))
        return String.fromCharCode(((code - 65 + shift) % 26) + 65);
      return char;
    })
    .join("");
}
console.log(caesarCipher("Hello", 1)); // "Ifmmp"
