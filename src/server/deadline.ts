// Bound response time; this does not by itself cancel underlying database I/O.
export async function withDeadline<T>(operation: Promise<T>, milliseconds: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      operation,
      new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("Dependency deadline exceeded")), milliseconds); }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
