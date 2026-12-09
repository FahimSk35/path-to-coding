// Pure logic: turns skills + dependencies + career requirements + learner scores
// into skill gaps and an ordered roadmap. No database access in here.

export type SkillRow = {
  id: string; name: string; short: string; description: string;
  difficulty: string; duration: string; topics: string[]; requires: string[];
};
export type Req = { skillId: string; target: number; jobShare: number };

export type Gap = {
  skillId: string; name: string; score: number | null; target: number;
  jobShare: number; priority: "High" | "Medium" | "Low" | "Met"; reason: string;
};
export type Stage = {
  order: number; skill: SkillRow; status: "Completed" | "Recommended Next" | "Upcoming" | "Final Goal";
  score: number | null; target: number; depth: string; isCareerSkill: boolean; unlocked: boolean;
};

const PREREQ_TARGET = 50;

export function depthLabel(target: number) {
  if (target >= 70) return "Strong working knowledge";
  if (target >= 50) return "Solid basics";
  return "Awareness / basics";
}

export function neededSkills(skills: SkillRow[], reqs: Req[]) {
  const byId = new Map(skills.map((s) => [s.id, s]));
  const needed = new Set<string>();
  const visit = (id: string) => {
    if (needed.has(id)) return;
    needed.add(id);
    byId.get(id)?.requires.forEach(visit);
  };
  reqs.forEach((r) => visit(r.skillId));
  return needed;
}

// Order skills so every skill comes after what it requires.
export function topoOrder(skills: SkillRow[], ids: Set<string>) {
  const byId = new Map(skills.map((s) => [s.id, s]));
  const out: SkillRow[] = [];
  const seen = new Set<string>();
  const rank = new Map(skills.map((s, i) => [s.id, i]));
  const visit = (id: string) => {
    if (seen.has(id) || !ids.has(id)) return;
    seen.add(id);
    const s = byId.get(id)!;
    [...s.requires].sort((a, b) => rank.get(a)! - rank.get(b)!).forEach(visit);
    out.push(s);
  };
  [...ids].sort((a, b) => rank.get(a)! - rank.get(b)!).forEach(visit);
  return out;
}

export function computeGaps(skills: SkillRow[], reqs: Req[], scores: Map<string, number>): Gap[] {
  const byId = new Map(skills.map((s) => [s.id, s]));
  const order: Record<Gap["priority"], number> = { High: 0, Medium: 1, Low: 2, Met: 3 };
  return reqs
    .map((r) => {
      const score = scores.get(r.skillId) ?? null;
      const diff = r.target - (score ?? 0);
      const priority: Gap["priority"] = diff <= 0 ? "Met" : diff >= 30 || score === null ? "High" : diff >= 15 ? "Medium" : "Low";
      const name = byId.get(r.skillId)!.name;
      const reason =
        score === null ? `Not assessed yet. About ${r.jobShare}% of job postings mention this.`
        : priority === "Met" ? "You meet the target for this career."
        : `${diff} points below target. About ${r.jobShare}% of job postings mention this.`;
      return { skillId: r.skillId, name, score, target: r.target, jobShare: r.jobShare, priority, reason };
    })
    .sort((a, b) => order[a.priority] - order[b.priority] || b.jobShare - a.jobShare);
}

export function computeRoadmap(
  skills: SkillRow[], reqs: Req[], scores: Map<string, number>, completed: Set<string>,
): Stage[] {
  const needed = neededSkills(skills, reqs);
  const ordered = topoOrder(skills, needed);
  const targetOf = new Map(reqs.map((r) => [r.skillId, r.target]));
  const isDone = (id: string) => {
    const sc = scores.get(id);
    return completed.has(id) || (sc !== undefined && sc >= (targetOf.get(id) ?? PREREQ_TARGET));
  };
  let recommended = false;
  const stages: Stage[] = ordered.map((skill, i) => {
    const done = isDone(skill.id);
    const unlocked = skill.requires.every(isDone);
    let status: Stage["status"] = "Upcoming";
    if (done) status = "Completed";
    else if (unlocked && !recommended) { status = "Recommended Next"; recommended = true; }
    const target = targetOf.get(skill.id) ?? PREREQ_TARGET;
    return {
      order: i + 1, skill, status, score: scores.get(skill.id) ?? null, target,
      depth: depthLabel(target), isCareerSkill: targetOf.has(skill.id), unlocked,
    };
  });
  const last = stages[stages.length - 1];
  if (last && last.status === "Upcoming") last.status = "Final Goal";
  return stages;
}

export function readiness(gaps: Gap[]) {
  if (!gaps.length) return 0;
  // average of (score / target) capped at 100, unassessed counts as 0
  const sum = gaps.reduce((a, g) => a + Math.min(100, ((g.score ?? 0) / g.target) * 100), 0);
  return Math.round(sum / gaps.length);
}
