type Prettify<T> = { [K in keyof T]: T[K] } & {};

class Flow<T extends object = {}> {
  private constructor(private readonly data: T) {}

  static start(): Flow<{}> {
    return new Flow({});
  }

  exec<R extends object>(fn: (data: T) => R): Flow<Prettify<T & R>> {
    return new Flow({ ...this.data, ...fn(this.data) }) as Flow<
      Prettify<T & R>
    >;
  }

  get result(): Prettify<T> {
    return this.data as Prettify<T>;
  }
}

export const flow = () => Flow.start();
