const MRP_2024 = 3692;
const MAX_DEBT = 1600 * MRP_2024;

function checkEligibility(analysis) {
  const debtOk = Number(analysis.totalDebt || 0) <= MAX_DEBT;
  const propertyOk = analysis.hasProperty === false;
  const overdueOk = Number(analysis.maxOverdueMonths || 0) >= 12;

  const eligible = debtOk && propertyOk && overdueOk;
  const reasons = [];

  if (!debtOk) reasons.push(`долг превышает 1600 МРП (${MAX_DEBT.toLocaleString('ru-RU')} ₸)`);
  if (!propertyOk) reasons.push('обнаружено имущество');
  if (!overdueOk) reasons.push('просрочка меньше 12 месяцев');

  return {
    eligible,
    reason: eligible ? 'Все критерии внесудебного банкротства соблюдены.' : reasons.join('; '),
    thresholds: { maxDebt: MAX_DEBT, minOverdueMonths: 12 }
  };
}

module.exports = { checkEligibility };
