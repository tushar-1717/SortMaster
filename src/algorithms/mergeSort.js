
export function mergeSort(array) {
  const arr = [...array];
  const steps = [];

  function merge(left, mid, right) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        array: [...arr],
        comparing: [left + i, mid + 1 + j],
        swapped: false
      });

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }

      steps.push({
        array: [...arr],
        comparing: [k],
        swapped: true
      });

      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];

      steps.push({
        array: [...arr],
        comparing: [k],
        swapped: true
      });

      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];

      steps.push({
        array: [...arr],
        comparing: [k],
        swapped: true
      });

      j++;
      k++;
    }
  }

  function divide(left, right) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    divide(left, mid);
    divide(mid + 1, right);

    merge(left, mid, right);
  }

  divide(0, arr.length - 1);

  return steps;
}
