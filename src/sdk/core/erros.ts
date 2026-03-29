export class SdkBridgeUnavailableError extends Error {
  constructor() {
    super("SuperBrasil bridge não está disponível neste ambiente.");
    this.name = "SdkBridgeUnavailableError";
  }
}

export class SdkOperationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SdkOperationError";
  }
}