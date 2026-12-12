
export function heapSort(array) {
  const arr = [...array];
  const steps = [];
  const n = arr.length;

  function heapify(size, root) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    // Compare root with left child
    if (left < size) {
      steps.push({
        array: [...arr],
        comparing: [largest, left],
        swapped: false,
      });

      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }

    // Compare largest with right child
    if (right < size) {
      steps.push({
        array: [...arr],
        comparing: [largest, right],
        swapped: false,
      });

      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    // Swap if root is not largest
    if (largest !== root) {
      [arr[root], arr[largest]] = [
        arr[largest],
        arr[root],
      ];

      steps.push({
        array: [...arr],
        comparing: [root, largest],
        swapped: true,
      });

      heapify(size, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];

    steps.push({
      array: [...arr],
      comparing: [0, i],
      swapped: true,
    });

    heapify(i, 0);
  }

  return steps;
}
