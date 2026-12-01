function isPrime(number: number): boolean {
  if (number < 2) return false;

  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    if (number % divisor === 0) return false;
  }

  return true;
}

function formatNumber(number: number): string {
  if (number % 15 === 0) return "FooBar";
  if (number % 3 === 0) return "Foo";
  if (number % 5 === 0) return "Bar";
  return String(number);
}

const numbers = Array.from({ length: 100 }, (_, index) => index + 1);
const output = numbers
  .reverse()
  .filter((number) => !isPrime(number))
  .map(formatNumber);

console.log(output.join(", "));
