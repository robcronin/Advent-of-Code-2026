const getCounterAndCounts = (input: string[]) => {
  const counter: Record<string, number> = {};
  input.forEach((i) => {
    counter[i] = counter[i] ? counter[i] + 1 : 1;
  });
  const counts = Object.values(counter).sort((a, b) => b - a);

  return { counter, counts };
};

export const day1 = (input: string[]) => {
  const { counter, counts } = getCounterAndCounts(input);

  const mostCommons = Object.keys(counter).filter((key) =>
    counts.slice(0, 3).includes(counter[key]),
  );

  return +mostCommons[0]! * +mostCommons[1]! * +mostCommons[2]!;
};

export const day1part2 = (input: string[]) => {
  const { counter, counts } = getCounterAndCounts(input);

  const leastCommons = Object.keys(counter).filter((key) =>
    counts.slice(counts.length - 3, counts.length).includes(counter[key]),
  );

  return +leastCommons[0]! * +leastCommons[1]! * +leastCommons[2]!;
};
