// Transfer mantıklılık skor hesaplama fonksiyonu
// score = (avg_rating * 0.4) + (contribution_score * 0.3)
//         - (injury_risk * 0.2) - (salary * 0.1)

function calculateRecommendationScore({ avg_rating, contribution_score, injury_risk, salary }) {
  const score = (Number(avg_rating) * 0.4)
    + (Number(contribution_score) * 0.3)
    - (Number(injury_risk) * 0.2)
    - (Number(salary) * 0.1);
  return Number(score.toFixed(2));
}

module.exports = { calculateRecommendationScore };

