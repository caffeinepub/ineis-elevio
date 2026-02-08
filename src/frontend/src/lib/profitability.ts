type TimePeriod = 'daily' | 'weekly' | 'monthly';

/**
 * Calculate energy cost for a given time period
 * @param powerUsageWatts - Power consumption in watts
 * @param uptimePercent - Uptime percentage (0-100)
 * @param electricityCostPerKwh - Cost per kilowatt-hour in USD
 * @param period - Time period for calculation
 * @returns Energy cost in USD
 */
export function calculateEnergyCost(
  powerUsageWatts: number,
  uptimePercent: number,
  electricityCostPerKwh: number,
  period: TimePeriod
): number {
  const hoursPerPeriod = {
    daily: 24,
    weekly: 24 * 7,
    monthly: 24 * 30,
  };

  const hours = hoursPerPeriod[period];
  const effectiveHours = hours * (uptimePercent / 100);
  const energyKwh = (powerUsageWatts * effectiveHours) / 1000;
  return energyKwh * electricityCostPerKwh;
}

/**
 * Calculate profit after deducting energy costs and pool fees
 * @param grossRevenue - Gross revenue before costs
 * @param energyCost - Energy cost for the period
 * @param poolFeePercent - Pool fee percentage (0-100)
 * @returns Net profit in USD
 */
export function calculateProfit(grossRevenue: number, energyCost: number, poolFeePercent: number): number {
  const poolFee = grossRevenue * (poolFeePercent / 100);
  return grossRevenue - poolFee - energyCost;
}

/**
 * Calculate break-even time in days
 * @param upfrontCost - Initial hardware investment
 * @param dailyProfit - Daily net profit
 * @returns Number of days to break even, or Infinity if never profitable
 */
export function calculateBreakEven(upfrontCost: number, dailyProfit: number): number {
  if (dailyProfit <= 0) return Infinity;
  return upfrontCost / dailyProfit;
}
