// Count how many posts mention each distinct term, in first-seen order.
export function countTerms(posts) {
  const counts = [];
  for (const post of posts)
    for (const term of new Set(post.toLowerCase().split(/\W+/).filter(Boolean)))
      {
        const seen = counts.find((entry) => entry[0] === term);
        if (seen) seen[1]++;
        else counts.push([term, 1]);
      }
  return counts;
}
