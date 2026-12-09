export function bubblesort(arr: number[], direction: string = "ascending"): number[] {
    const list = Array.from(arr);
    const n = list.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (direction === "descending order") {
                if (list[j] < list[j + 1]) {
                    [list[j], list[j + 1]] = [list[j + 1], list[j]];
                }
            } else {
                if (list[j] > list[j + 1]) {
                    [list[j], list[j + 1]] = [list[j + 1], list[j]];
                }
            }
        }
    }
    return list;
}