export class Flow<T extends object = {}> {
  private constructor(private readonly data: T) {}

  static start(): Flow<{}> {
    return new Flow({});
  }

  step<R extends object>(fn: (data: T) => R): Flow<R> {
    return new Flow(fn(this.data));
  }

  get value(): T {
    return this.data;
  }
}
