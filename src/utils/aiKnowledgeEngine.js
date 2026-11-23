const ignoredWords = new Set([
  'about', 'can', 'could', 'document', 'documents', 'find', 'for', 'get', 'have', 'how',
  'need', 'our', 'show', 'team', 'tell', 'the', 'this', 'use', 'want', 'what', 'where',
  'which', 'with', 'would', 'you'
]);

function searchTerms(text = '') {
  return new Set((text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])
    .filter(word => word.length >= 3 && !ignoredWords.has(word))
    .map(word => word.replace(/([^s])s$/, '$1')));
}

function scoreDocument(document, query, terms) {
  if (query.includes(document.title.toLowerCase())) return Infinity;

  const title = searchTerms(document.title);
  const category = searchTerms(document.category);
  const description = searchTerms(document.description);
  return [...terms].reduce((score, word) =>
    score + (title.has(word) ? 3 : category.has(word) ? 2 : Number(description.has(word))), 0);
}

export function queryKnowledgeEngine(userInput, currentPersona, documents = []) {
  const query = userInput.trim().toLowerCase();
  const terms = searchTerms(query);
  const matches = documents
    .map(document => ({ document, score: scoreDocument(document, query, terms) }))
    .filter(match => match.score > 0)
    .sort((a, b) => b.score - a.score);

  if (matches.length) {
    const bestMatches = matches.filter(match => match.score === matches[0].score).slice(0, 3);
    const citations = bestMatches.map(({ document }) => ({
      title: document.title,
      owner: document.ownerBranch,
      reviewed: document.lastReviewed,
      url: document.url,
      system: document.system
    }));
    const summaries = bestMatches.map(({ document }) => [document.title, document.description].filter(Boolean).join('\n'));
    return { answer: summaries.join('\n\n'), citations };
  }

  if (/\bonboard(?:ing)?\b|\bfirst day\b/.test(query)) {
    return {
      answer: currentPersona.onboardingTasks
        ? 'Open My Work Hub to see your Onboarding Checklist and Team Documents. Check off each step as you complete it.'
        : 'Open the Manager Dashboard to see who is still onboarding and send a reminder.',
      citations: []
    };
  }

  return {
    answer: 'I couldn’t find a matching document in your library. Try searching for the document title or a few words from its description, or ask your manager which resource to use.',
    citations: []
  };
}
