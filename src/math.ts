export function add(a: number, b: number): number {
  return a + b;
}

// BUG: no validation for empty/null input
export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export class Calculator {
  private history: number[] = [];
  compute(fn: (a: number, b: number) => number, a: number, b: number): number {
    const result = fn(a, b);
    this.history.push(result);
    return result;
  }
  getHistory(): number[] { return [...this.history]; }
}
