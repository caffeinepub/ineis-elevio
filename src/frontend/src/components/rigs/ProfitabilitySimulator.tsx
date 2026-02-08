import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { calculateEnergyCost, calculateProfit, calculateBreakEven } from '../../lib/profitability';
import type { MiningRig } from '../../backend';
import { TrendingUp, Zap, DollarSign, Calendar } from 'lucide-react';

interface ProfitabilitySimulatorProps {
  rig: MiningRig;
}

export default function ProfitabilitySimulator({ rig }: ProfitabilitySimulatorProps) {
  const [inputMode, setInputMode] = useState<'yield' | 'revenue'>('yield');
  const [coinPrice, setCoinPrice] = useState(0);
  const [dailyYield, setDailyYield] = useState(0);
  const [dailyRevenue, setDailyRevenue] = useState(0);
  const [upfrontCost, setUpfrontCost] = useState(0);

  const dailyEnergyCost = calculateEnergyCost(
    rig.powerUsage,
    rig.uptimePercent,
    rig.electricityCostPerKwh,
    'daily'
  );
  const weeklyEnergyCost = calculateEnergyCost(
    rig.powerUsage,
    rig.uptimePercent,
    rig.electricityCostPerKwh,
    'weekly'
  );
  const monthlyEnergyCost = calculateEnergyCost(
    rig.powerUsage,
    rig.uptimePercent,
    rig.electricityCostPerKwh,
    'monthly'
  );

  const effectiveDailyRevenue = inputMode === 'yield' ? dailyYield * coinPrice : dailyRevenue;

  const dailyProfit = calculateProfit(effectiveDailyRevenue, dailyEnergyCost, rig.poolFeePercent);
  const weeklyProfit = dailyProfit * 7;
  const monthlyProfit = dailyProfit * 30;

  const breakEvenDays = upfrontCost > 0 ? calculateBreakEven(upfrontCost, dailyProfit) : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Profitability Simulator
        </CardTitle>
        <CardDescription>
          Calculate potential profits based on current market conditions and operating costs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={inputMode} onValueChange={(v) => setInputMode(v as 'yield' | 'revenue')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="yield">Coin Yield + Price</TabsTrigger>
            <TabsTrigger value="revenue">Expected Revenue</TabsTrigger>
          </TabsList>

          <TabsContent value="yield" className="space-y-4 mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dailyYield">Daily Coin Yield</Label>
                <Input
                  id="dailyYield"
                  type="number"
                  step="0.00001"
                  value={dailyYield}
                  onChange={(e) => setDailyYield(parseFloat(e.target.value) || 0)}
                  placeholder="e.g., 0.05"
                />
                <p className="text-xs text-muted-foreground">Expected coins mined per day</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="coinPrice">Coin Price (USD)</Label>
                <Input
                  id="coinPrice"
                  type="number"
                  step="0.01"
                  value={coinPrice}
                  onChange={(e) => setCoinPrice(parseFloat(e.target.value) || 0)}
                  placeholder="e.g., 2500"
                />
                <p className="text-xs text-muted-foreground">Current market price per coin</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="dailyRevenue">Expected Daily Revenue (USD)</Label>
              <Input
                id="dailyRevenue"
                type="number"
                step="0.01"
                value={dailyRevenue}
                onChange={(e) => setDailyRevenue(parseFloat(e.target.value) || 0)}
                placeholder="e.g., 15.50"
              />
              <p className="text-xs text-muted-foreground">Total expected revenue per day before costs</p>
            </div>
          </TabsContent>
        </Tabs>

        <div className="space-y-2">
          <Label htmlFor="upfrontCost">Upfront Hardware Cost (USD) - Optional</Label>
          <Input
            id="upfrontCost"
            type="number"
            step="1"
            value={upfrontCost}
            onChange={(e) => setUpfrontCost(parseFloat(e.target.value) || 0)}
            placeholder="e.g., 5000"
          />
          <p className="text-xs text-muted-foreground">Initial investment to calculate break-even time</p>
        </div>

        <div className="border-t pt-6">
          <h4 className="font-semibold mb-4">Profitability Analysis</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="bg-muted/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Zap className="h-4 w-4 text-amber-500" />
                  Daily
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Energy Cost:</span>
                  <span className="font-semibold">${dailyEnergyCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Revenue:</span>
                  <span className="font-semibold">${effectiveDailyRevenue.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Profit:</span>
                  <span className={`font-bold ${dailyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${dailyProfit.toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  Weekly
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Energy Cost:</span>
                  <span className="font-semibold">${weeklyEnergyCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Revenue:</span>
                  <span className="font-semibold">${(effectiveDailyRevenue * 7).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Profit:</span>
                  <span className={`font-bold ${weeklyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${weeklyProfit.toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  Monthly
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Energy Cost:</span>
                  <span className="font-semibold">${monthlyEnergyCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Revenue:</span>
                  <span className="font-semibold">${(effectiveDailyRevenue * 30).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Profit:</span>
                  <span className={`font-bold ${monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${monthlyProfit.toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {breakEvenDays !== null && (
            <Card className="mt-4 bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Break-Even Time</p>
                    <p className="text-2xl font-bold">
                      {breakEvenDays === Infinity
                        ? 'Never (negative profit)'
                        : `${breakEvenDays.toFixed(0)} days`}
                    </p>
                    {breakEvenDays !== Infinity && (
                      <p className="text-sm text-muted-foreground mt-1">
                        ≈ {(breakEvenDays / 30).toFixed(1)} months
                      </p>
                    )}
                  </div>
                  <Calendar className="h-12 w-12 text-primary opacity-50" />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="text-xs text-muted-foreground space-y-1 pt-4 border-t">
          <p>
            <strong>Assumptions:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Pool fee of {rig.poolFeePercent}% applied to gross revenue</li>
            <li>Uptime of {rig.uptimePercent}% factored into energy calculations</li>
            <li>Electricity cost: ${rig.electricityCostPerKwh.toFixed(3)}/kWh</li>
            <li>Results are estimates and actual performance may vary</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
