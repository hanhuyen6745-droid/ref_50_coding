function difference(arr1: number[], arr2: number[]): number[] {
    return arr1.filter(x => !arr2.includes(x));
}
console.log(difference([1, 2, 3], [2, 3, 4])); // [1]S