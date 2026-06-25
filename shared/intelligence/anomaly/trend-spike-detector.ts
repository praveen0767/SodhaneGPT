export class TrendSpikeDetector {
  static isSpike(currentValue: number, historicalAverage: number) {
    return currentValue > historicalAverage * 1.5;
  }
}
