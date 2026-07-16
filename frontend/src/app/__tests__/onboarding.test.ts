// Onboarding DNA calculation unit tests

interface Profile {
  skills: string[];
  interests: string[];
  currentChallenges: string;
  careerGoal: string;
}

function calculateOnboardingMetrics(profile: Profile) {
  const skillsLen = profile.skills.length;
  const interestsLen = profile.interests.length;
  const challenges = profile.currentChallenges;
  const careerGoal = profile.careerGoal;

  const leadership = Math.min(95, Math.max(45, 50 + skillsLen * 5 + (careerGoal.includes("leader") ? 8 : 0)));
  const technical = Math.min(95, Math.max(40, 45 + (careerGoal.includes("tech") ? 25 : 0) + skillsLen * 3));
  const growth = Math.min(95, Math.max(50, 50 + skillsLen * 4 + interestsLen * 2));

  const successScore = Math.floor((leadership * 0.4) + (technical * 0.4) + (growth * 0.2));

  return { leadership, technical, growth, successScore };
}

describe("SHENova Onboarding Math calculations", () => {
  it("should calculate higher technical index when goal contains technical tags", () => {
    const profile = {
      skills: ["React", "CSS"],
      interests: ["AI"],
      currentChallenges: "None",
      careerGoal: "Senior tech leader"
    };

    const result = calculateOnboardingMetrics(profile);
    expect(result.technical).toBeGreaterThanOrEqual(70);
    expect(result.leadership).toBeGreaterThanOrEqual(60);
    expect(result.successScore).toBeGreaterThanOrEqual(60);
  });
});
