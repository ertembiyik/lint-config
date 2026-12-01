declare const logger: { info(message: string): void };

export function report(value: number): void {
  logger.info(`value ${value}`);
}
