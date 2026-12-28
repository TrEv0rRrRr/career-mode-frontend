export class IdIsRequiredException extends Error {
  constructor(id: string) {
    super(`${id} is required`);
  }
}
