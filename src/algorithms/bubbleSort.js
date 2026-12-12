
export function bubbleSort(array) {
  const arr = [...array];
  const steps = [];

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {

      // Record comparison
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapped: false
      });

      if (arr[j] > arr[j + 1]) {
        // Swap elements
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        steps.push({
          array: [...arr],
          comparing: [j, j + 1],
          swapped: true
        });
      }
    }
  }

  return steps;
}
