import { DOCUMENT_FAQS, GENERAL_QUESTIONS, HR_PORTAL, OPS_EVENTS_CALENDAR, PAY_CALENDAR } from '../data/mockData';
import { ACCESSIBILITY_GUIDE } from '../data/accessibilityGuide';

const ignoredWords = new Set([
  'about', 'can', 'could', 'doc', 'docs', 'document', 'documents', 'does', 'find', 'for', 'get',
  'have', 'how', 'need', 'our', 'say', 'should', 'show', 'team', 'tell', 'the', 'this', 'use',
  'want', 'what', 'where', 'which', 'with', 'would', 'you', 'your', 'who', 'are', 'before', 'ontario'
]);

const ALLOWED_SHORT_WORDS = new Set(['hr', 'it', 'ui', 'ci', 'qa', 'pr', 'ai', 'ba']);

const SYNONYMS = {
  laptop: ['hardware', 'equipment', 'computer'],
  laptops: ['hardware', 'equipment', 'computer'],
  computer: ['hardware', 'equipment'],
  computers: ['hardware', 'equipment'],
  pc: ['hardware', 'equipment'],
  monitor: ['hardware', 'equipment'],
  monitors: ['hardware', 'equipment'],
  org: ['organization', 'organizational'],
  hiring: ['hr', 'recruitment'],
  recruit: ['hiring', 'hr'],
  recruitment: ['hiring', 'hr'],
  spec: ['kit', 'skill'],
  specs: ['spec', 'kit', 'skill'],
  skills: ['skill', 'kit', 'spec'],
  kit: ['spec', 'skill'],
  parity: ['spec', 'migrating', 'visual'],
  migrate: ['migrating', 'migration', 'spec'],
  migration: ['migrating', 'spec', 'parity'],
  rai: ['responsible', 'security', 'gate'],
  aoda: ['accessibility', 'accessible', 'ui'],
  fippa: ['privacy', 'quality']
};

const RESTRICTED_PEOPLE =
  'I can only share your own information. Details about other employees, such as their onboarding progress or tasks, are available to managers only.';
const RESTRICTED_DOCUMENT =
  'That document isn’t shared with you. You can only open documents assigned to your team or shared with all teams. Say “List documents” to see yours.';

function normalize(text = '') {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');
}

function searchTerms(text) {
  const words = normalize(text).split(' ')
    .filter(word => (word.length >= 3 || ALLOWED_SHORT_WORDS.has(word)) && !ignoredWords.has(word))
    .map(word => word.replace(/([^s])s$/, '$1'));

  const result = new Set(words);
  for (const word of words) {
    const syns = SYNONYMS[word];
    if (syns) {
      for (const syn of syns) {
        result.add(syn);
      }
    }
  }
  return result;
}

function hasWord(query, word) {
  return ` ${query} `.includes(` ${word} `);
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
  return { id: document.id, title: document.title, system: document.system, url: document.url };
}

function isManager(persona) {
  return persona?.personaType === 'management';
}

/** The single source of truth for who can open a document. */
export function canAccessDocument(document, persona) {
  if (isManager(persona)) return true;
  return document.teamIds === null || (
    Array.isArray(document.teamIds) && document.teamIds.includes(persona?.teamId)
  );
}

function teamName(teams, id) {
  return teams.find(team => team.id === id)?.name ?? id;
}

function audienceLabel(document, teams) {
  return document.teamIds === null ? 'All teams' : document.teamIds.map(id => teamName(teams, id)).join(', ');
}

function answerFromDocuments(documents) {
  const summaries = documents.map(document => {
    if (documents.length === 1) return document.description || document.title;
    return [document.title, document.description].filter(Boolean).join('\n');
  });
  return { answer: summaries.join('\n\n'), citations: documents.map(cite) };
}

function progressOf(person) {
  const tasks = person.onboardingTasks ?? [];
  return { done: tasks.filter(task => task.done).length, total: tasks.length, tasks };
}

/* ---------- Questions each person sees as suggestions ---------- */

function faqsFor(documents) {
  return documents.flatMap(document => (DOCUMENT_FAQS[document.id] ?? []).map(faq => ({ ...faq, document })));
}

// Every view shows the same small number of suggestions: two for the person's role, then the shared ones.
const MAX_SUGGESTIONS = 5;
const GENERAL_SUGGESTIONS = [GENERAL_QUESTIONS.paystub, GENERAL_QUESTIONS.payCalendar, GENERAL_QUESTIONS.events];

export function getSuggestedQuestions(persona, { allDocuments = [] } = {}) {
  const documents = allDocuments.filter(document => canAccessDocument(document, persona));
  const accessibilityQuestion = documents.some(document => document.id === ACCESSIBILITY_GUIDE.id)
    ? DOCUMENT_FAQS[ACCESSIBILITY_GUIDE.id][0].q
    : null;

  if (isManager(persona)) {
    return ['Who hasn’t finished onboarding?', 'Give me a team summary', accessibilityQuestion, ...GENERAL_SUGGESTIONS]
      .filter(Boolean).slice(0, MAX_SUGGESTIONS);
  }

  const teamDocuments = documents.filter(document => document.teamIds !== null);
  const sharedDocuments = documents.filter(document => document.teamIds === null);
  const tasks = persona.onboardingTasks ?? [];
  const onboardingDone = tasks.length > 0 && tasks.every(task => task.done);
  const onboardingQuestion = onboardingDone ? 'Is my onboarding complete?' : 'What’s left in my onboarding?';
  const documentQuestion = [...teamDocuments, ...sharedDocuments]
    .filter(document => document.id !== ACCESSIBILITY_GUIDE.id)
    .map(document => DOCUMENT_FAQS[document.id]?.[0]?.q)
    .find(Boolean);

  return [onboardingQuestion, documentQuestion, accessibilityQuestion, ...GENERAL_SUGGESTIONS].filter(Boolean).slice(0, MAX_SUGGESTIONS);
}

/* ---------- General OPS answers (paystubs, pay calendar, events) ---------- */

function parseDay(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

const longDay = date => date.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const shortDay = date => date.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });

function answerPaystub() {
  return {
    answer: [
      'To see your paystubs:',
      `1. Go to ${HR_PORTAL.url}`,
      '2. Select Payroll.',
      '3. Choose the Paycheques option.',
      '',
      'You’ll then have access to all of your paystubs.'
    ].join('\n'),
    citations: [HR_PORTAL]
  };
}

function answerPayCalendar(now) {
  const today = startOfDay(now);
  const paydays = PAY_CALENDAR.paydays.map(parseDay).filter(date => date >= today);
  const holidays = PAY_CALENDAR.holidays
    .map(holiday => ({ ...holiday, date: parseDay(holiday.date) }))
    .filter(holiday => holiday.date >= today);
  const lines = [];

  if (paydays.length) {
    const [next, ...later] = paydays;
    lines.push(next.getTime() === today.getTime() ? `Today is a payday (${longDay(next)}).` : `Your next payday is ${longDay(next)}.`);
    if (later.length) lines.push('', 'Later paydays:', ...later.map(date => `• ${shortDay(date)}`));
  } else {
    lines.push('There are no more paydays left on the pay calendar.');
  }

  lines.push('');

  if (holidays.length) {
    const [next, ...later] = holidays;
    lines.push(`The next holiday is ${longDay(next.date)} (${next.name}).`);
    if (later.length) lines.push('', 'Later holidays:', ...later.map(holiday => `• ${shortDay(holiday.date)}: ${holiday.name}`));
  } else {
    lines.push('There are no more holidays left on the pay calendar.');
  }

  lines.push('', 'Dates come from the OPS pay and holidays calendar for November and December 2026.');
  return { answer: lines.join('\n'), citations: [] };
}

function answerEvents(now) {
  const today = startOfDay(now);
  const upcoming = OPS_EVENTS_CALENDAR.events.filter(event => !event.until || parseDay(event.until) >= today);
  const citations = [{
    id: 'ops-events-calendar',
    title: 'OPS Events Calendar',
    system: 'InsideOPS',
    url: OPS_EVENTS_CALENDAR.url
  }];

  if (!upcoming.length) {
    return { answer: `There are no upcoming events on the OPS Events Calendar (last updated ${OPS_EVENTS_CALENDAR.lastUpdated}).`, citations };
  }

  const categories = [...new Set(upcoming.map(event => event.category))];
  const sections = categories.map(category => [
    category,
    ...upcoming.filter(event => event.category === category).map(event => `• ${event.when}: ${event.title}`)
  ].join('\n'));

  return {
    answer: [`Upcoming OPS events (calendar last updated ${OPS_EVENTS_CALENDAR.lastUpdated}):`, ...sections].join('\n\n'),
    citations
  };
}

function answerGeneral(query, now) {
  if (/\b(?:pay ?stubs?|pay ?cheques?|pay ?checks?|pay ?slips?|payroll)\b/.test(query)) return answerPaystub();
  if (/\b(?:pay ?days?|pay dates?|holidays?|next pay|when (?:do|will|am) i (?:get )?paid)\b/.test(query)) return answerPayCalendar(now);
  if (/\b(?:events?|learning sessions?|impact thursdays?|united way)\b/.test(query)) return answerEvents(now);
  return null;
}

/* ---------- Onboarding ---------- */

function answerOwnOnboarding(persona, documents, { nextOnly = false } = {}) {
  const { done, total, tasks } = progressOf(persona);
  if (!total) return { answer: 'There are no onboarding steps assigned to you.', citations: [] };

  const pending = tasks.filter(task => !task.done);
  if (!pending.length) return { answer: `Onboarding complete. You’ve checked off all ${total} steps.`, citations: [] };

  const shown = nextOnly ? pending.slice(0, 1) : pending;
  const citations = [];
  const lines = shown.map(task => {
    const terms = searchTerms(task.text);
    const best = documents
      .map(document => ({ document, score: scoreDocument(document, terms) }))
      .filter(match => match.score >= 4)
      .sort((a, b) => b.score - a.score)[0];
    if (best && !citations.some(item => item.id === best.document.id)) citations.push(cite(best.document));
    return `• ${task.text}${best ? ` (see “${best.document.title}”)` : ''}`;
  });

  const intro = nextOnly
    ? `Your next onboarding step (${done} of ${total} done):`
    : `You’ve completed ${done} of ${total} onboarding steps. Here’s what’s left:`;
  return {
    answer: [intro, ...lines, '', 'Check off your progress in the Onboarding Checklist in My Work Hub.'].join('\n'),
    citations
  };
}

function describeProgress(person, teams) {
  const { done, total, tasks } = progressOf(person);
  const lines = [
    `${person.name} · ${person.role} · ${teamName(teams, person.teamId)}`,
    person.onboardingComplete ? `Onboarding complete (${done} of ${total} steps).` : `Onboarding: ${done} of ${total} steps done.`,
    ...tasks.map(task => `${task.done ? '✓' : '○'} ${task.text}`)
  ];
  if (person.reminderCount > 0) {
    const when = person.lastRemindedAt ? `, last on ${new Date(person.lastRemindedAt).toLocaleDateString('en-CA')}` : '';
    lines.push(`${person.reminderCount} ${person.reminderCount === 1 ? 'reminder' : 'reminders'} sent${when}.`);
  }
  return lines.join('\n');
}

/* ---------- Manager answers (full visibility) ---------- */

function answerManager(query, context, documents) {
  const { people, teams } = context;
  const mentioned = people.filter(person => {
    const [first] = normalize(person.name).split(' ');
    return hasWord(query, first) || query.includes(normalize(person.name));
  });
  const wantsProgress = /\b(?:onboard\w*|progress|tasks?|status|left|remaining|pending|steps?)\b/.test(query);
  const wantsAccess = /\b(?:access|docs|documents|see|open|visible)\b/.test(query);

  if (mentioned.length) {
    if (wantsAccess && !wantsProgress) {
      return {
        answer: mentioned.map(person => {
          const visible = documents.filter(document => canAccessDocument(document, person));
          return `${person.name} (${teamName(teams, person.teamId)}) can open ${visible.length} ${visible.length === 1 ? 'document' : 'documents'}:\n${visible.map(document => `• ${document.title} — ${audienceLabel(document, teams)}`).join('\n')}`;
        }).join('\n\n'),
        citations: []
      };
    }
    return { answer: mentioned.map(person => describeProgress(person, teams)).join('\n\n'), citations: [] };
  }

  const team = teams.find(item => normalize(item.name).split(' ').some(word => word.length > 3 && hasWord(query, word))
    || (item.id === 'engineering' && hasWord(query, 'software')));

  if (/\b(?:who|which|list|show)\b/.test(query) && /\b(?:team|members|employees|people|users)\b/.test(query) && team) {
    const members = people.filter(person => person.teamId === team.id);
    return {
      answer: members.length
        ? `${team.name} has ${members.length} active ${members.length === 1 ? 'member' : 'members'}:\n${members.map(person => {
          const { done, total } = progressOf(person);
          return `• ${person.name} · ${person.role} · onboarding ${done}/${total}`;
        }).join('\n')}`
        : `${team.name} has no active members.`,
      citations: []
    };
  }

  if (/\bonboard\w*\b/.test(query) && /\b(?:incomplete|behind|pending|hasn t|haven t|not finished|unfinished|still|finished|complete\w*)\b/.test(query)) {
    const behind = people.filter(person => !person.onboardingComplete);
    if (!behind.length) return { answer: 'Everyone on your teams has completed onboarding.', citations: [] };
    return {
      answer: `${behind.length} of ${people.length} active ${people.length === 1 ? 'person has' : 'people have'} unfinished onboarding:\n${behind.map(person => {
        const { done, total } = progressOf(person);
        return `• ${person.name} (${teamName(teams, person.teamId)}): ${done} of ${total} steps${person.reminderCount ? `, ${person.reminderCount} reminder(s) sent` : ''}`;
      }).join('\n')}\n\nOpen People and onboarding to send a reminder.`,
      citations: []
    };
  }

  if (/\b(?:summary|overview|snapshot)\b/.test(query)) {
    const complete = people.filter(person => person.onboardingComplete).length;
    const lines = teams.map(item => {
      const members = people.filter(person => person.teamId === item.id);
      const docs = documents.filter(document => document.teamIds?.includes(item.id)).length;
      return `• ${item.name}: ${members.length} active, ${docs} team-specific documents`;
    });
    return {
      answer: [
        `${people.length} active ${people.length === 1 ? 'person' : 'people'}, ${complete} with onboarding complete, ${people.length - complete} still in progress.`,
        ...lines,
        (() => {
          const shared = documents.filter(document => document.teamIds === null).length;
          return `${shared} ${shared === 1 ? 'document is' : 'documents are'} shared with all teams.`;
        })()
      ].join('\n'),
      citations: []
    };
  }

  if (/\b(?:restricted|specific|audience|assigned|permissions?)\b/.test(query) && /\b(?:docs|documents)\b/.test(query)) {
    const restricted = documents.filter(document => document.teamIds !== null);
    return {
      answer: restricted.length
        ? `${restricted.length} ${restricted.length === 1 ? 'document is' : 'documents are'} limited to specific teams:\n${restricted.map(document => `• ${document.title}: ${audienceLabel(document, teams)}`).join('\n')}`
        : 'Every document is shared with all teams.',
      citations: restricted.slice(0, 5).map(cite)
    };
  }

  return null;
}

/* ---------- Employee guard rails ---------- */

function mentionsOtherPerson(query, persona, context) {
  const everyone = [...context.people, context.manager].filter(Boolean);
  return everyone.some(person => {
    if (person.id === persona.id) return false;
    const [first] = normalize(person.name).split(' ');
    return hasWord(query, first) || query.includes(normalize(person.name));
  });
}

function asksAboutOthersInGeneral(query) {
  const others = /\b(?:other|others|another|everyone|everybody|colleagues?|coworkers?|teammates?|employees|people|members|someone|who)\b/;
  const topic = /\b(?:onboard\w*|progress|tasks?|status|reminders?|behind|finished|complete\w*|joined|email|salary|performance)\b/;
  return others.test(query) && topic.test(query);
}

function isOutOfScope(query) {
  return /\b(?:premier|prime minister|mayor|politics|weather|cafeteria)\b/.test(query);
}

/* ---------- Main entry point ---------- */

export function queryKnowledgeEngine(userInput, currentPersona, allDocuments = [], context = {}) {
  const query = normalize(userInput);

  if (isOutOfScope(query)) {
    return {
      answer: 'I’m not trained on that topic yet, but it’s something we’re developing. For now, I can help with:\n• Onboarding questions\n• OPS platform guides (WIN, LearnON, InfoGO, EWRS, etc.)\n• Your team’s specific documents\n• General pay and calendar information\n\nTry asking “What’s left in my onboarding?” or “List documents” to see what I can help with.',
      citations: []
    };
  }

  const people = context.people ?? [];
  const teams = context.teams ?? [];
  const fullContext = { ...context, people, teams };
  const manager = isManager(currentPersona);

  // Access is decided here, not in the UI, so the chatbot never sees more than the person can.
  const documents = allDocuments.filter(document => canAccessDocument(document, currentPersona));
  const hiddenDocuments = allDocuments.filter(document => !canAccessDocument(document, currentPersona));

  if (!manager) {
    if (mentionsOtherPerson(query, currentPersona, fullContext) || asksAboutOthersInGeneral(query)) {
      return { answer: RESTRICTED_PEOPLE, citations: [], restricted: true };
    }
    if (hiddenDocuments.some(document => query.includes(normalize(document.title)))) {
      return { answer: RESTRICTED_DOCUMENT, citations: [], restricted: true };
    }
  }

  const faqs = faqsFor(documents);
  const exactFaq = faqs.find(faq => normalize(faq.q) === query);
  if (exactFaq) return { answer: exactFaq.a, citations: [cite(exactFaq.document)] };

  const generalAnswer = answerGeneral(query, context.now ?? new Date());
  if (generalAnswer) return generalAnswer;

  if (manager) {
    const managerAnswer = answerManager(query, fullContext, allDocuments);
    if (managerAnswer) return managerAnswer;
  }

  const exactMatches = documents.filter(document => {
    const title = normalize(document.title);
    return title && ` ${query} `.includes(` ${title} `);
  });
  if (exactMatches.length) return answerFromDocuments(exactMatches.slice(0, 3));

  if (!manager) {
    if (/\bmy manager\b/.test(query) && context.manager) {
      return { answer: `Your manager is ${context.manager.name}, ${context.manager.role}.`, citations: [] };
    }
    if (/\b(?:my role|my team|who am i)\b/.test(query)) {
      return { answer: `You’re ${currentPersona.name}, ${currentPersona.role}, on the ${teamName(teams, currentPersona.teamId)} team.`, citations: [] };
    }
    if (/\b(?:next|what should i do|where do i start)\b/.test(query) && /\b(?:step|do|start|task)\b/.test(query)) {
      return answerOwnOnboarding(currentPersona, documents, { nextOnly: true });
    }
  }

  if (/\b(?:onboard(?:ing)?|remind(?:er)?|first day|remaining tasks|checklist progress|getting started)\b/.test(query)) {
    if (manager) {
      return { answer: 'In People and onboarding on the manager dashboard, find the person with incomplete onboarding and select Remind. They’ll see the reminder in My Work Hub.', citations: [] };
    }
    return answerOwnOnboarding(currentPersona, documents);
  }

  if (!manager && /\b(?:shared|everyone|all teams|every team)\b/.test(query) && /\b(?:docs|documents)\b/.test(query)) {
    const shared = documents.filter(document => document.teamIds === null);
    return {
      answer: shared.length ? 'These documents are shared with all teams:' : 'No documents are shared with all teams right now.',
      citations: shared.map(cite)
    };
  }

  if (/^(?:list|show)(?: (?:all|available|my|team|me|the))* (?:docs|documents)$|^(?:what|which) (?:docs|documents) (?:can|do) i|^which documents can i access$/.test(query)) {
    const answer = documents.length > 0
      ? `You can open ${documents.length} ${documents.length === 1 ? 'document' : 'documents'}.${documents.length > 5 ? ' Here are the first five. Ask by topic or title to find more.' : ' Open any document below.'}`
      : 'There are no documents in your library yet.';
    return { answer, citations: documents.slice(0, 5).map(cite) };
  }

  const terms = searchTerms(query);

  const fuzzyFaq = faqs
    .map(faq => {
      const faqTerms = searchTerms(faq.q);
      const overlap = [...terms].filter(word => faqTerms.has(word)).length;
      return { faq, overlap, ratio: overlap / Math.max(1, Math.min(terms.size, faqTerms.size)) };
    })
    .filter(match => match.overlap >= Math.min(2, terms.size) && match.ratio >= 0.6)
    .sort((a, b) => b.overlap - a.overlap || b.ratio - a.ratio)[0];
  if (fuzzyFaq) return { answer: fuzzyFaq.faq.a, citations: [cite(fuzzyFaq.faq.document)] };

  const matches = documents
    .map(document => ({ document, score: scoreDocument(document, terms) }))
    .filter(match => match.score >= 2)
    .sort((a, b) => b.score - a.score);

  // If the best match is a document this person can't open, say so instead of returning a weaker one.
  const hiddenScore = Math.max(0, ...hiddenDocuments.map(document => scoreDocument(document, terms)));
  if (!manager && hiddenScore >= 5 && hiddenScore > (matches[0]?.score ?? 0)) {
    return { answer: RESTRICTED_DOCUMENT, citations: [], restricted: true };
  }

  if (matches.length) {
    const bestMatches = matches.filter(match => match.score === matches[0].score).slice(0, 3);
    return answerFromDocuments(bestMatches.map(match => match.document));
  }

  // Not trained on this topic
  return {
    answer: `I’m not trained on that topic yet, but it’s something we’re developing. For now, I can help with:\n• Onboarding questions\n• OPS platform guides (WIN, LearnON, InfoGO, EWRS, etc.)\n• Your team’s specific documents\n• General pay and calendar information\n\nTry asking “What’s left in my onboarding?” or “List documents” to see what I can help with.`,
    citations: []
  };
}
