export function add(a: number, b: number): number {
  return a + b;
}

export function greet(name: string): string {
  if (!name || name.trim().length === 0) {
    throw new Error('Name cannot be empty');
  }
  return `Hello, ${name.trim()}!`;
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
