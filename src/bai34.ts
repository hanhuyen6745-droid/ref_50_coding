function getWords(text: string): string[] {
  return text.trim().split(/\s+/);
}
console.log(getWords("hello world today")); // ["hello", "world", "today"]
