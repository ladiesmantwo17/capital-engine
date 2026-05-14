export function generateCompoundData({ annualInvestment, rate, years }) {
  const data = [];
  let capital = 0;
  let switchYear = null;

  for (let year = 1; year <= years; year++) {
    capital = capital * (1 + rate) + annualInvestment;
    const capitalGains = Math.round(capital * rate);
    if (!switchYear && capitalGains >= annualInvestment) {
      switchYear = year;
    }
    data.push({
      year,
      label: `${year}년`,
      노동투자: annualInvestment,
      자본수익: capitalGains,
      누적자산: Math.round(capital),
    });
  }

  return { data, switchYear };
}

export function formatKoreanNumber(n) {
  if (n >= 100000000) {
    const eok = Math.floor(n / 100000000);
    const man = Math.round((n % 100000000) / 10000);
    if (man === 0) return `${eok}억원`;
    return `${eok}억 ${man}만원`;
  }
  if (n >= 10000) {
    return `${Math.round(n / 10000)}만원`;
  }
  return `${n}원`;
}

export function formatAxis(value) {
  if (value >= 10000) return `${value / 10000}억`;
  if (value >= 1000) return `${value / 100}천`;
  return `${value}만`;
}
