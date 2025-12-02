/**
 * Implementation A: Iterative Loop
 *
 * Complexity:
 * - Time: O(n) - Linear time, as the loop runs 'n' times.
 * - Space: O(1) - Constant space, only uses a few variables.
 *
 * Efficiency: Good for small to medium 'n'. Slower for very large 'n'.
 */
function sum_to_n_a(n: number): number {
  let sum = 0;
  if (n >= 0) {
    for (let i = 1; i <= n; i++) {
      sum += i;
    }
  }
  else {
    for (let i = -1; i >= n; i--) {
      sum += i;
    }
  }
  return sum;
}

/**
 * Implementation B: Mathematical Formula (Arithmetic Series)
 *
 * Complexity:
 * - Time: O(1) - Constant time, uses a direct formula.
 * - Space: O(1) - Constant space.
 *
 * Efficiency: The most efficient solution. Instant results regardless of the size of 'n'.
 * Formula used: n * (Math.abs(n) + 1) / 2
 */
function sum_to_n_b(n: number): number {
  return (n * (Math.abs(n) + 1)) / 2;
}

/**
 * Implementation C: Recursive
 *
 * Complexity:
 * - Time: O(n) - Linear time, 'n' recursive calls.
 * - Space: O(n) - Linear space, due to the call stack building up 'n' frames.
 *
 * Efficiency: Least efficient. Can lead to "Maximum call stack size exceeded" errors for large 'n'.
 */
function sum_to_n_c(n: number): number {
  if (n === 0) return 0;

  if (n > 0) {
    return n + sum_to_n_c(n - 1);
  }
  else {
    return n + sum_to_n_c(n + 1);
  }
}

// --- Test Cases ---
console.log("--- Implementation A (Loop) ---");
console.log("sum_to_n_a(5):", sum_to_n_a(5));   // Expected: 15
console.log("sum_to_n_a(-5):", sum_to_n_a(-5)); // Expected: -15

console.log("\n--- Implementation B (Formula) ---");
console.log("sum_to_n_b(5):", sum_to_n_b(5));   // Expected: 15
console.log("sum_to_n_b(-5):", sum_to_n_b(-5)); // Expected: -15

console.log("\n--- Implementation C (Recursive) ---");
console.log("sum_to_n_c(5):", sum_to_n_c(5));   // Expected: 15
console.log("sum_to_n_c(-5):", sum_to_n_c(-5)); // Expected: -15