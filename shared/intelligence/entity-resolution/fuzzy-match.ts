export class FuzzyMatch {
  static calculateDistance(str1: string, str2: string) {
    // Mock Levenshtein distance
    return str1 === str2 ? 1.0 : 0.5;
  }
}
