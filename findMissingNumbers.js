function findMissingNumbers(sequence, N) {
  const bigN = BigInt(N);

  // Formulas for the total sum and sum of squares
  const totalSum = (bigN * (bigN + 1n)) / 2n;
  const totalSquareSum = (bigN * (bigN + 1n) * (2n * bigN + 1n)) / 6n;

  // Actual sums
  let sum = 0n;
  let squareSum = 0n;

  for (const num of sequence) {
    const bigNum = BigInt(num);
    sum += bigNum;
    squareSum += bigNum * bigNum;
  }

  // Differences
  const sum_ab = totalSum - sum;               // a + b
  const sumSq_ab = totalSquareSum - squareSum; // a^2 + b^2

  // ab = ((a+b)^2 - (a^2+b^2)) / 2
  const ab = (sum_ab * sum_ab - sumSq_ab) / 2n;

  // Discriminant of a quadratic equation
  const D = sum_ab * sum_ab - 4n * ab;
  const sqrtD = BigInt(Math.sqrt(Number(D)));

  const a = (sum_ab + sqrtD) / 2n;
  const b = (sum_ab - sqrtD) / 2n;

  return [Number(a), Number(b)];
}

// Example
const sequence = [1, 4, 5, 6, 7, 8, 9, 10]; // missing 2 and 3
console.log(findMissingNumbers(sequence, 10)); // [2, 3]

// Алгоритм робить один прохід масивом, тому його тимчасова складність O(N). За пам'яттю він використовує лише кілька змінних сум і дискримінанта, тобто O(1). Менше ніж O(N) у часі зробити не можна, тому що потрібно хоча б раз обробити кожне число.
// Можна використати reduce, але я обрав простий цикл for. Він продуктивніший, особливо на великих масивах, тому що уникає накладних витрат на колбеки.