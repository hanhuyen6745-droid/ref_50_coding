function csvToArray(csv: string): string[][] {
  return csv
    .trim()
    .split("\n")
    .map((row) => row.split(","));
}
console.log(csvToArray("1,2,3\n4,5,6")); // [["1", "2", "3"], ["4", "5", "6"]]
