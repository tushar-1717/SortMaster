
export function quickSort(array) {
  const arr = [...array];
  const steps = [];

  function partition(low, high) {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      // Compare current element with pivot
      steps.push({
        array: [...arr],
        comparing: [j, high],
        swapped: false,
      });

      if (arr[j] < pivot) {
        i++;

        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];

          steps.push({
            array: [...arr],
            comparing: [i, j],
            swapped: true,
          });
        }
      }
    }

    // Place pivot in its correct position
    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

      steps.push({
        array: [...arr],
        comparing: [i + 1, high],
        swapped: true,
      });
    }

    return i + 1;
  }

  function sort(low, high) {
    if (low < high) {
      const pivotIndex = partition(low, high);

      sort(low, pivotIndex - 1);
      sort(pivotIndex + 1, high);
    }
  }

  sort(0, arr.length - 1);

  return steps;
}
