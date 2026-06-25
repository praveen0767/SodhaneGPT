import { DistrictContext } from './district-context';

export class ComparativeAnalysis {
  static compare(d1Id: string, d2Id: string, socioData: any[]) {
    const ctx1 = DistrictContext.evaluate(d1Id, socioData);
    const ctx2 = DistrictContext.evaluate(d2Id, socioData);

    if (ctx1.missing || ctx2.missing) return { explanation: "Insufficient data for comparison." };

    let primaryDifference = "";
    
    const unempDiff = Math.abs(ctx1.profile.unemploymentRate - ctx2.profile.unemploymentRate);
    const urbDiff = Math.abs(ctx1.profile.urbanizationIndex - ctx2.profile.urbanizationIndex);

    if (unempDiff > urbDiff && unempDiff > 2.0) {
      const higher = ctx1.profile.unemploymentRate > ctx2.profile.unemploymentRate ? d1Id : d2Id;
      primaryDifference = `Divergence driven primarily by employment metrics. District ${higher} carries a significantly heavier unemployment burden (${unempDiff.toFixed(1)}% delta).`;
    } else if (urbDiff > 20) {
      const higher = ctx1.profile.urbanizationIndex > ctx2.profile.urbanizationIndex ? d1Id : d2Id;
      primaryDifference = `Divergence driven by target exposure density. District ${higher} is substantially more urbanized, changing the routine activity pattern.`;
    } else {
      primaryDifference = "Socio-economic profiles are structurally similar; crime differentials are likely operational rather than environmental.";
    }

    return {
      d1Context: ctx1,
      d2Context: ctx2,
      primaryDifference
    };
  }
}
