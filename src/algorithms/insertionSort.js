export function insertionSort(array) {
  const arr = [...array];
  const steps = [];

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapped: false
      });

      arr[j + 1] = arr[j];

      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapped: true
      });

      j--;
    }

    arr[j + 1] = key;

    steps.push({
      array: [...arr],
      comparing: [j + 1, i],
      swapped: false
    });
  }

  return steps;
}
