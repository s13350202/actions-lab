// 加法
export function add(a, b) {
  return a + b;
}

// 減法：PR1 刻意保留 Bug，供測試偵測
export function subtract(a, b) {
  return a + b;
}

// 乘法
export function multiply(a, b) {
  return a * b;
}

// 除法
export function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }

  return a / b;
}