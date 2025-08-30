function longestWord(text: string): string {
  return text
    .split(" ")
    .reduce(
      (longest, word) => (word.length > longest.length ? word : longest),
      ""
    );
}
console.log(longestWord("hello world today is beautiful")); // "beautiful"
