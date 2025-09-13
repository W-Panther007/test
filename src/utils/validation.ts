import { FormData, FormErrors } from '../types';

export const validateForm = (formData: FormData): FormErrors => {
  const errors: FormErrors = {};

  // Target Goal validation
  const targetGoal = parseFloat(formData.targetGoal.replace(/[£,]/g, ''));
  if (!formData.targetGoal || isNaN(targetGoal) || targetGoal <= 0) {
    errors.targetGoal = 'Please enter a valid target goal amount';
  } else if (targetGoal < 1000) {
    errors.targetGoal = 'Target goal must be at least £1,000';
  }

  // Years to Invest validation
  const years = parseFloat(formData.yearsToInvest);
  if (!formData.yearsToInvest || isNaN(years) || years <= 0) {
    errors.yearsToInvest = 'Please enter a valid number of years';
  } else if (years < 1 || years > 50) {
    errors.yearsToInvest = 'Investment period must be between 1 and 50 years';
  }

  // Monthly Contribution validation
  const monthlyContrib = parseFloat(formData.monthlyContribution.replace(/[£,]/g, ''));
  if (!formData.monthlyContribution || isNaN(monthlyContrib) || monthlyContrib < 0) {
    errors.monthlyContribution = 'Please enter a valid monthly contribution amount';
  }

  // Starting Capital validation
  const startingCapital = parseFloat(formData.startingCapital.replace(/[£,]/g, ''));
  if (!formData.startingCapital || isNaN(startingCapital) || startingCapital < 0) {
    errors.startingCapital = 'Please enter a valid starting capital amount';
  }

  // Risk Tolerance validation
  if (!formData.riskTolerance) {
    errors.riskTolerance = 'Please select a risk tolerance';
  }

  return errors;
};