import type { MiningRig } from '../backend';

export function validateRig(rig: MiningRig): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!rig.name || rig.name.trim() === '') {
    errors.name = 'Rig name is required';
  }

  if (!rig.algorithm || rig.algorithm.trim() === '') {
    errors.algorithm = 'Algorithm/coin is required';
  }

  if (rig.hashrate < 0) {
    errors.hashrate = 'Hashrate must be non-negative';
  }

  if (!rig.hashrateUnit || rig.hashrateUnit.trim() === '') {
    errors.hashrateUnit = 'Hashrate unit is required';
  }

  if (rig.powerUsage < 0) {
    errors.powerUsage = 'Power usage must be non-negative';
  }

  if (rig.electricityCostPerKwh < 0) {
    errors.electricityCostPerKwh = 'Electricity cost must be non-negative';
  }

  if (rig.poolFeePercent < 0 || rig.poolFeePercent > 100) {
    errors.poolFeePercent = 'Pool fee must be between 0 and 100';
  }

  if (rig.uptimePercent < 0 || rig.uptimePercent > 100) {
    errors.uptimePercent = 'Uptime must be between 0 and 100';
  }

  return errors;
}
