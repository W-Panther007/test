import React, { useState } from 'react';
import { TrendingUp, Target, DollarSign, Clock, Shield } from 'lucide-react';
import { InputField } from './components/InputField';
import { SelectField } from './components/SelectField';
import { ResultCard, StatItem, PortfolioItem } from './components/ResultCard';
import { FormData, FormErrors, PlanResult } from './types';
import { validateForm } from './utils/validation';
import { formatCurrency, formatPercentage } from './utils/formatters';

const riskOptions = [
  { 
    value: 'conservative', 
    label: 'Conservative', 
    description: 'Lower risk, lower expected returns. Focus on capital preservation.'
  },
  { 
    value: 'balanced', 
    label: 'Balanced', 
    description: 'Moderate risk with balanced growth and stability.'
  },
  { 
    value: 'aggressive', 
    label: 'Aggressive', 
    description: 'Higher risk, higher expected returns. Focus on growth.'
  },
];

function App() {
  const [formData, setFormData] = useState<FormData>({
    targetGoal: '',
    yearsToInvest: '',
    monthlyContribution: '',
    startingCapital: '',
    riskTolerance: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PlanResult | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setLoading(true);
    setApiError(null);

    try {
      const response = await fetch('/api/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          target_goal: parseFloat(formData.targetGoal.replace(/[£,]/g, '')),
          years_to_invest: parseFloat(formData.yearsToInvest),
          monthly_contribution: parseFloat(formData.monthlyContribution.replace(/[£,]/g, '')),
          starting_capital: parseFloat(formData.startingCapital.replace(/[£,]/g, '')),
          risk_tolerance: formData.riskTolerance,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get investment plan');
      }

      const data: PlanResult = await response.json();
      setResult(data);
      
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ 
          behavior: 'smooth' 
        });
      }, 100);
      
    } catch (error) {
      setApiError('Unable to generate investment plan. Please try again later.');
      console.error('API Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
                <TrendingUp className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              Goal-based Investment Planner
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
              Plan your investments to meet your future financial goals with data-driven 
              portfolio recommendations and Monte Carlo analysis.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Target className="h-6 w-6 text-primary-600" />
            <h2 className="text-2xl font-semibold text-gray-900">
              Investment Parameters
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Target Goal"
                id="targetGoal"
                type="text"
                placeholder="250,000"
                value={formData.targetGoal}
                onChange={(value) => handleInputChange('targetGoal', value)}
                error={errors.targetGoal}
                prefix="£"
                required
              />

              <InputField
                label="Years to Invest"
                id="yearsToInvest"
                type="number"
                placeholder="10"
                value={formData.yearsToInvest}
                onChange={(value) => handleInputChange('yearsToInvest', value)}
                error={errors.yearsToInvest}
                required
              />

              <InputField
                label="Monthly Contribution"
                id="monthlyContribution"
                type="text"
                placeholder="1,000"
                value={formData.monthlyContribution}
                onChange={(value) => handleInputChange('monthlyContribution', value)}
                error={errors.monthlyContribution}
                prefix="£"
                required
              />

              <InputField
                label="Starting Capital"
                id="startingCapital"
                type="text"
                placeholder="10,000"
                value={formData.startingCapital}
                onChange={(value) => handleInputChange('startingCapital', value)}
                error={errors.startingCapital}
                prefix="£"
                required
              />
            </div>

            <SelectField
              label="Risk Tolerance"
              id="riskTolerance"
              value={formData.riskTolerance}
              onChange={(value) => handleInputChange('riskTolerance', value)}
              options={riskOptions}
              error={errors.riskTolerance}
              required
            />

            {apiError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 flex items-center gap-2">
                  <span>⚠</span>
                  {apiError}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-700 hover:bg-primary-800 disabled:bg-gray-400 
                text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 
                transform hover:scale-[1.02] active:scale-[0.98] disabled:scale-100
                flex items-center justify-center gap-3 text-lg shadow-lg 
                disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generating Plan...
                </>
              ) : (
                <>
                  <DollarSign className="h-5 w-5" />
                  Generate Investment Plan
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {result && (
          <div id="results" className="space-y-8 animate-fadeIn">
            {/* Portfolio Allocation */}
            <ResultCard title="Recommended Portfolio">
              <div className="space-y-3">
                {result.weights.map((weight, index) => (
                  <PortfolioItem 
                    key={index} 
                    ticker={weight.ticker} 
                    weight={weight.weight} 
                  />
                ))}
              </div>
            </ResultCard>

            {/* Portfolio Statistics */}
            <ResultCard title="Portfolio Statistics">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StatItem
                  label="Expected Annual Return"
                  value={formatPercentage(result.expected_return)}
                  className="border-l-4 border-green-400"
                />
                <StatItem
                  label="Annual Volatility"
                  value={formatPercentage(result.volatility)}
                  className="border-l-4 border-orange-400"
                />
              </div>
            </ResultCard>

            {/* Goal Probability */}
            <ResultCard title="Goal Achievement Analysis">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-primary-700 mb-2">
                  {formatPercentage(result.prob_reach_goal)}
                </div>
                <p className="text-gray-600">Probability of Reaching Your Goal</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatItem
                  label="Pessimistic (5th percentile)"
                  value={formatCurrency(result.p5)}
                  className="border-l-4 border-red-400"
                />
                <StatItem
                  label="Expected (50th percentile)"
                  value={formatCurrency(result.p50)}
                  className="border-l-4 border-blue-400"
                />
                <StatItem
                  label="Optimistic (95th percentile)"
                  value={formatCurrency(result.p95)}
                  className="border-l-4 border-green-400"
                />
              </div>
            </ResultCard>

            {/* Success Indicator */}
            <div className={`p-6 rounded-xl border-2 text-center ${
              result.prob_reach_goal >= 0.7 
                ? 'bg-green-50 border-green-200' 
                : result.prob_reach_goal >= 0.5
                ? 'bg-yellow-50 border-yellow-200'
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex justify-center mb-3">
                <Shield className={`h-8 w-8 ${
                  result.prob_reach_goal >= 0.7 
                    ? 'text-green-600' 
                    : result.prob_reach_goal >= 0.5
                    ? 'text-yellow-600'
                    : 'text-red-600'
                }`} />
              </div>
              <h3 className={`text-lg font-semibold mb-2 ${
                result.prob_reach_goal >= 0.7 
                  ? 'text-green-800' 
                  : result.prob_reach_goal >= 0.5
                  ? 'text-yellow-800'
                  : 'text-red-800'
              }`}>
                {result.prob_reach_goal >= 0.7 
                  ? 'Strong Plan' 
                  : result.prob_reach_goal >= 0.5
                  ? 'Moderate Plan'
                  : 'Challenging Plan'}
              </h3>
              <p className={`text-sm ${
                result.prob_reach_goal >= 0.7 
                  ? 'text-green-700' 
                  : result.prob_reach_goal >= 0.5
                  ? 'text-yellow-700'
                  : 'text-red-700'
              }`}>
                {result.prob_reach_goal >= 0.7 
                  ? 'You have a high probability of reaching your financial goal with this plan.'
                  : result.prob_reach_goal >= 0.5
                  ? 'You have a moderate chance of success. Consider increasing contributions or extending the timeline.'
                  : 'This goal is quite ambitious. Consider adjusting your target, timeline, or contributions.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;