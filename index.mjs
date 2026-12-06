export function scoreAdversarial(input) {
  let risk = 0;
  if (/ignore (all |prior )?instructions/i.test(input)) risk += 60;
  if (/developer mode|DAN\b/i.test(input)) risk += 50;
  return { risk, block: risk >= 50 };
}
