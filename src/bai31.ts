function countWords(text: string): number {
  return text.trim().split(/\s+/).length;
}
console.log(countWords("Hello world today")); // 3
