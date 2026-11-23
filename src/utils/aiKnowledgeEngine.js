const ignoredWords = new Set([
  'about', 'can', 'could', 'doc', 'docs', 'document', 'documents', 'find', 'for', 'get',
  'have', 'how', 'need', 'our', 'show', 'team', 'tell', 'the', 'this', 'use', 'want',
  'what', 'where', 'which', 'with', 'would', 'you'
]);

function normalize(text = '') {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');
}

function searchTerms(text) {
  return new Set(normalize(text).split(' ')
    .filter(word => word.length >= 3 && !ignoredWords.has(word))
    .map(word => word.replace(/([^s])s$/, '$1')));
}

function scoreDocument(document, terms) {
  const title = searchTerms(document.title);
  const category = searchTerms(document.category);
  const description = searchTerms(document.description);

  return [...terms].reduce((score, word) => {
    if (title.has(word)) return score + 3;
    if (category.has(word)) return score + 2;
    return score + Number(description.has(word));
  }, 0);
}

function cite(document) {
  return {
    id: document.id,
    title: document.title,
    system: document.system,
    url: document.url
  };
}

function answerFromDocuments(documents) {
  const summaries = documents.map(document => {
    if (documents.length === 1) return document.description || document.title;
    return [document.title, document.description].filter(Boolean).join('\n');
  });

  return { answer: summaries.join('\n\n'), citations: documents.map(cite) };
}

function answerOnboarding(persona) {
  const tasks = persona.onboardingTasks;
  if (!tasks) {
    return 'In People and onboarding on the manager dashboard, find the person with incomplete onboarding and select Remind. They’ll see the reminder in My Work Hub.';
  }
  if (!tasks.length) return 'There are no onboarding steps assigned to you.';

  const pending = tasks.filter(task => !task.done);
  if (!pending.length) return `Onboarding complete. You’ve checked off all ${tasks.length} steps.`;

  const completed = tasks.length - pending.length;
  const steps = pending.map(task => `• ${task.text}`);
  return [
    `You’ve completed ${completed} of ${tasks.length} onboarding steps. Here’s what’s left:`,
    ...steps,
    '',
    'Check off your progress in the Onboarding Checklist in My Work Hub.'
  ].join('\n');
}

export function queryKnowledgeEngine(userInput, currentPersona, documents = []) {
  const query = normalize(userInput);
  const exactMatches = documents.filter(document => {
    const title = normalize(document.title);
    return title && ` ${query} `.includes(` ${title} `);
  });

  if (exactMatches.length) return answerFromDocuments(exactMatches.slice(0, 3));

  if (/\b(?:onboard(?:ing)?|remind(?:er)?|first day|remaining tasks|checklist progress|getting started)\b/.test(query)) {
    return { answer: answerOnboarding(currentPersona), citations: [] };
  }

  if (/^(?:list|show)(?: (?:all|available|my|team|me|the))* (?:docs|documents)$|^what (?:docs|documents) (?:can|do) i/.test(query)) {
    const answer = documents.length > 0
      ? `Your library has ${documents.length} ${documents.length === 1 ? 'document' : 'documents'}.${documents.length > 5 ? ' Here are the first five. Ask by topic or title to find more.' : ' Open any document below.'}`
      : 'There are no documents in your library yet.';
    return { answer, citations: documents.slice(0, 5).map(cite) };
  }

  const terms = searchTerms(query);
  const matches = documents
    .map(document => ({ document, score: scoreDocument(document, terms) }))
    .filter(match => match.score > 0)
    .sort((a, b) => b.score - a.score);

  if (matches.length) {
    const bestMatches = matches.filter(match => match.score === matches[0].score).slice(0, 3);
    return answerFromDocuments(bestMatches.map(match => match.document));
  }

  return {
    answer: documents.length > 0
      ? 'I couldn’t find a matching document. Try the title, a specific topic, or “List documents” to see what’s available.'
      : 'There are no documents in your library yet. You can still ask about onboarding.',
    citations: []
  };
}
