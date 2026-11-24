

const STOP = new Set(['the','a','an','is','are','what','where','how','do','i','my','for','of','to','and','in','on','me','can','who']);
const words = s => s.toLowerCase().split(/\W+/).filter(w => w && !STOP.has(w));

function score(item, qWords, fields) {
  const text = fields.map(f => item[f] || '').join(' ').toLowerCase();
  return qWords.reduce((n, w) => n + (text.includes(w) ? 1 : 0), 0);
}

export function queryKnowledgeEngine(input, user, data) {
  const { documents = [], tasks = [], employees = [] } = data;
  const q = words(input);

  const docs  = user.isManager ? documents : documents.filter(d => d.teamIds?.includes(user.teamId));
  const myTasks = user.isManager ? tasks : tasks.filter(t => t.assigneeId === user.id);
  const people = user.isManager ? employees : [];

  // 2. Task questions
  if (/\b(task|todo|due|assigned)\b/i.test(input)) {
    const open = myTasks.filter(t => t.status !== 'done');
    return { answer: open.length
      ? `You have ${open.length} open task(s):\n` + open.map(t => `• **${t.title}** (due ${t.due})`).join('\n')
      : 'You have no open tasks.', citations: [] };
  }

  // 3. Manager-only people questions
  if (user.isManager && /\b(who|team|employee|onboard)/i.test(input)) {
    const hits = people.filter(p => score(p, q, ['name','role','teamId','status']) > 0);
    if (hits.length) return { answer: hits.map(p => `• **${p.name}**: ${p.role} (${p.status})`).join('\n'), citations: [] };
  }

  // 4. Document search
  const ranked = docs
    .map(d => ({ d, s: score(d, q, ['title','description','content','category']) }))
    .filter(r => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 3);

  if (!ranked.length) return {
    answer: "I couldn't find that in the documents shared with your team. You can flag it as missing below.",
    citations: [], escalation: 'mpbsdp-knowledge@ontario.ca' };

  return {
    answer: `Here's what I found in your team's documents:\n\n${ranked[0].d.content || ranked[0].d.description}`,
    citations: ranked.map(({ d }) => ({ title: d.title, owner: d.ownerBranch, reviewed: d.lastReviewed, url: d.url })),
  };
}