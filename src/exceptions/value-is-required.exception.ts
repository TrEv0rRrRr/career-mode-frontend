export class ValueIsRequiredException extends Error {
  constructor(value: string) {
    super(`${value} is required`);
  }
}
