class Flow<T extends object = {}> {
  private constructor(private readonly data: T) {}

  static start(): Flow<{}> {
    return new Flow({});
  }

  exec<R extends object>(
    fn: (data: T) => R,
    remap?: Partial<Record<keyof T, keyof T>>,
  ): Flow<R> {
    let data = this.data;

    if (remap) {
      data = { ...this.data };
      for (const [target, source] of Object.entries(remap)) {
        (data as any)[target] = this.data[source as keyof T];
      }
    }

    return new Flow(fn(data));
  }

  get result(): T {
    return this.data;
  }
}

export const flow = () => Flow.start();
