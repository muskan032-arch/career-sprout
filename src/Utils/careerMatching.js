
import { careers } from "../data/careers";

const MATCH_WEIGHTS = {
  interests: 40,
  skills: 35,
  careerGoals: 15,
  workStyles: 10,
};

const interestLabels = {
  technology: "technology",
  data: "data and analytics",
  business: "business",
  creative: "creativity and design",
  healthcare: "healthcare",
  engineering: "engineering",
  education: "education",
  public_service: "public service",
  hospitality: "hospitality",
  ai: "artificial intelligence",
};

const skillLabels = {
  problem_solving: "problem-solving",
  communication: "communication",
  creativity: "creativity",
  technical: "technical skills",
  analytical: "analytical thinking",
  leadership: "leadership",
  teamwork: "teamwork",
  research: "research",
  organization: "organization",
};

const goalLabels = {
  salary: "good earning potential",
  growth: "career growth",
  creativity: "creative work",
  impact: "making a positive impact",
  security: "career stability",
  flexibility: "work flexibility",
  entrepreneurship: "entrepreneurship",
};

const workStyleLabels = {
  independent: "independent work",
  team: "teamwork",
  hybrid: "a balance of independent and team work",
  leadership: "leadership responsibilities",
  flexible: "a flexible work environment",
};

function getArray(value) {
  return Array.isArray(value) ? value : [];
}

function getSingleValue(value) {
  return typeof value === "string" ? value : "";
}

// Measures overlap while considering both the student's
// selections and the career's profile.
function calculateOverlapScore(selected, careerValues) {
  if (!selected.length || !careerValues.length) return 0;

  const selectedSet = new Set(selected);
  const careerSet = new Set(careerValues);

  const commonValues = [...selectedSet].filter((value) =>
    careerSet.has(value)
  );

  if (!commonValues.length) return 0;

  return (
    (2 * commonValues.length /
      (selectedSet.size + careerSet.size)) *
    100
  );
}

function calculatePreferenceScore(selected, careerValues) {
  if (!selected || !careerValues.length) return 0;

  return careerValues.includes(selected) ? 100 : 0;
}

function getMatchedValues(selected, careerValues) {
  const careerSet = new Set(careerValues);

  return selected.filter((value) => careerSet.has(value));
}

function calculateScoreBreakdown(career, answers) {
  const selectedInterests = getArray(answers.interests);
  const selectedSkills = getArray(answers.skills);
  const selectedGoal = getSingleValue(answers.career_goal);
  const selectedWorkStyle = getSingleValue(answers.work_style);

  const careerInterests = getArray(career.interests);
  const careerSkills = getArray(career.assessmentSkills);
  const careerGoals = getArray(career.careerGoals);
  const careerWorkStyles = getArray(career.workStyles);

  const breakdown = {
    interests: calculateOverlapScore(
      selectedInterests,
      careerInterests
    ),
    skills: calculateOverlapScore(
      selectedSkills,
      careerSkills
    ),
    careerGoals: calculatePreferenceScore(
      selectedGoal,
      careerGoals
    ),
    workStyles: calculatePreferenceScore(
      selectedWorkStyle,
      careerWorkStyles
    ),
  };

  // Only include dimensions the student actually answered.
  // This prevents unanswered sections from lowering the score.
  const activeDimensions = [
    {
      key: "interests",
      answered: selectedInterests.length > 0,
    },
    {
      key: "skills",
      answered: selectedSkills.length > 0,
    },
    {
      key: "careerGoals",
      answered: Boolean(selectedGoal),
    },
    {
      key: "workStyles",
      answered: Boolean(selectedWorkStyle),
    },
  ].filter((dimension) => dimension.answered);

  const totalWeight = activeDimensions.reduce(
    (total, dimension) =>
      total + MATCH_WEIGHTS[dimension.key],
    0
  );

  const matchPercentage = totalWeight
    ? Math.round(
        activeDimensions.reduce(
          (total, dimension) =>
            total +
            breakdown[dimension.key] *
              MATCH_WEIGHTS[dimension.key],
          0
        ) / totalWeight
      )
    : 0;

  return {
    breakdown,
    matchPercentage,
    matchedInterests: getMatchedValues(
      selectedInterests,
      careerInterests
    ),
    matchedSkills: getMatchedValues(
      selectedSkills,
      careerSkills
    ),
    matchedGoals: selectedGoal && careerGoals.includes(selectedGoal)
      ? [selectedGoal]
      : [],
    matchedWorkStyles:
      selectedWorkStyle &&
      careerWorkStyles.includes(selectedWorkStyle)
        ? [selectedWorkStyle]
        : [],
  };
}

function createExplanation(career, match) {
  const reasons = [];

  const interests = match.matchedInterests
    .map((value) => interestLabels[value] || value)
    .filter(Boolean);

  const skills = match.matchedSkills
    .map((value) => skillLabels[value] || value)
    .filter(Boolean);

  if (interests.length) {
    reasons.push(`your interests in ${interests.join(", ")}`);
  }

  if (skills.length) {
    reasons.push(`your strengths in ${skills.join(", ")}`);
  }

  const goal = match.matchedGoals[0];

  if (goal) {
    reasons.push(
      `your preference for ${goalLabels[goal] || goal}`
    );
  }

  const workStyle = match.matchedWorkStyles[0];

  if (workStyle) {
    reasons.push(
      `your preference for ${workStyleLabels[workStyle] || workStyle}`
    );
  }

  let explanation = reasons.length
    ? `This career aligns with ${reasons.join(" and ")}.`
    : "This is one of the closest available options based on your assessment.";

  if (career.education?.regulated) {
    const guidance = career.education.guidance;

    explanation += ` Check the required qualifications and professional requirements before pursuing this career.`;

    if (typeof guidance === "string" && guidance.trim()) {
      explanation += ` ${guidance.trim()}`;
    }
  }

  return explanation;
}

export function calculateCareerMatches(answers = {}) {
  const results = careers.map((career) => {
    const match = calculateScoreBreakdown(career, answers);

    return {
      ...career,
      matchPercentage: match.matchPercentage,
      matchBreakdown: match.breakdown,
      explanation: createExplanation(career, match),
    };
  });

  return results
    .filter((career) => career.matchPercentage > 0)
    .sort((a, b) => {
      if (b.matchPercentage !== a.matchPercentage) {
        return b.matchPercentage - a.matchPercentage;
      }

      if (
        b.matchBreakdown.interests !==
        a.matchBreakdown.interests
      ) {
        return (
          b.matchBreakdown.interests -
          a.matchBreakdown.interests
        );
      }

      return (
        b.matchBreakdown.skills -
        a.matchBreakdown.skills
      );
    })
    .slice(0, 5);
}
