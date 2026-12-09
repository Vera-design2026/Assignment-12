import { expect, test } from "vitest";
import { bubblesort } from "./bubble-sort";
import { readFileSync } from "node:fs";

const array = JSON.parse(readFileSync("./unsorted-decimal-array.json", "utf-8"));
//1
test("An unsorted array that needs several passes", function () {
 expect(bubblesort([9,5,1,3,7])).toEqual([1,3,5,7,9]);
});
//2
test("An already sorted array", function () {
    expect(bubblesort([1,3,5,7])).toEqual([1,3,5,7]);
});
//3
test("An array to sort in descending order", function () {
    expect(bubblesort([1,3,5,7,9],"descending order")).toEqual([9,7,5,3,1]);
});
//4
test("An array with duplicate values", function () {
    expect(bubblesort([1,3,1,5,3,9,5])).toEqual([1,1,3,3,5,5,9]);
});
//5
test("An array containing negative numbers, zero, and decimals", function () {
    expect(bubblesort([0,-9,1.5,3])).toEqual([-9,0,1.5,3]);
});
//6
test("An array with one element", function () {
    expect(bubblesort([1])).toEqual([1]);
});
//7
test("An empty array", function () {
   expect(bubblesort([])).toEqual([]);
});
//8
test("Keeps the original array unchanged", function () {
    const y = [1,3,5,7,9]
    bubblesort (y)
    expect(y).toEqual([1,3,5,7,9]);
});
