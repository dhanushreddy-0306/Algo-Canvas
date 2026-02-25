export function getBubbleSortAnimations(array) {
  const animations = [];
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      animations.push({ type: 'compare', indices: [j, j + 1] });
      if (arr[j].value > arr[j + 1].value) {
        animations.push({ type: 'swap', indices: [j, j + 1] });
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
      animations.push({ type: 'default', indices: [j, j + 1] });
    }
    animations.push({ type: 'sorted', indices: [n - 1 - i] });
  }
  animations.push({ type: 'sorted', indices: [0] });
  return animations;
}

export function getInsertionSortAnimations(array) {
  const animations = [];
  const arr = [...array];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      animations.push({ type: 'compare', indices: [j, j - 1] });
      if (arr[j].value < arr[j - 1].value) {
        animations.push({ type: 'swap', indices: [j, j - 1] });
        let temp = arr[j];
        arr[j] = arr[j - 1];
        arr[j - 1] = temp;
        animations.push({ type: 'default', indices: [j, j - 1] });
        j--;
      } else {
        animations.push({ type: 'default', indices: [j, j - 1] });
        break;
      }
    }
  }
  for (let i = 0; i < n; i++) animations.push({ type: 'sorted', indices: [i] });
  return animations;
}

export function getQuickSortAnimations(array) {
  const animations = [];
  const arr = [...array];

  function partition(low, high) {
    let pivot = arr[high].value;
    let i = low - 1;
    for (let j = low; j < high; j++) {
      animations.push({ type: 'compare', indices: [j, high] });
      animations.push({ type: 'default', indices: [j, high] });
      if (arr[j].value < pivot) {
        i++;
        animations.push({ type: 'swap', indices: [i, j] });
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
    animations.push({ type: 'swap', indices: [i + 1, high] });
    let temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    
    animations.push({ type: 'sorted', indices: [i + 1] });
    return i + 1;
  }

  function quickSortHelper(low, high) {
    if (low < high) { // Fixed to <
      let pi = partition(low, high);
      quickSortHelper(low, pi - 1);
      quickSortHelper(pi + 1, high);
    }
  }

  quickSortHelper(0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) animations.push({ type: 'sorted', indices: [i] });
  return animations;
}

export function getMergeSortAnimations(array) {
  const animations = [];
  // Deep copy for Merge Sort to prevent weird reference bugs
  const arr = array.map(item => ({ ...item }));

  function merge(l, m, r) {
    let n1 = m - l + 1;
    let n2 = r - m;
    let L = new Array(n1);
    let R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
      animations.push({ type: 'compare', indices: [l + i, m + 1 + j] });
      animations.push({ type: 'default', indices: [l + i, m + 1 + j] });
      
      if (L[i].value <= R[j].value) {
        // We pass the newHeight, not the whole object!
        animations.push({ type: 'overwrite', index: k, newHeight: L[i].value }); 
        arr[k] = L[i];
        i++;
      } else {
        animations.push({ type: 'overwrite', index: k, newHeight: R[j].value });
        arr[k] = R[j];
        j++;
      }
      k++;
    }
    while (i < n1) {
      animations.push({ type: 'overwrite', index: k, newHeight: L[i].value });
      arr[k] = L[i];
      i++; k++;
    }
    while (j < n2) {
      animations.push({ type: 'overwrite', index: k, newHeight: R[j].value });
      arr[k] = R[j];
      j++; k++;
    }
  }

  function mergeSortHelper(l, r) {
    if (l >= r) return;
    let m = l + Math.floor((r - l) / 2);
    mergeSortHelper(l, m);
    mergeSortHelper(m + 1, r);
    merge(l, m, r); // THE MISSING LINE THAT BROKE EVERYTHING!
  }

  mergeSortHelper(0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) animations.push({ type: 'sorted', indices: [i] });
  return animations;
}