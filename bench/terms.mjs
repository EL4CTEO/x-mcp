// Counts how many posts mention each distinct term, in first-seen order.
export function countTerms(posts) {
  const counts = new Map();
  for (const post of posts)
    for (const term of new Set(post.toLowerCase().split(/\W+/).filter(Boolean)))
      counts.set(term, (counts.get(term) ?? 0) + 1);
  return [...counts];
}
