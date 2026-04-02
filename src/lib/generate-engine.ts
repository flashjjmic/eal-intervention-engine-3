import { InterventionOutput } from "./types";

export function interventionToMarkdown(intervention: InterventionOutput): string {
  const lines: string[] = [];

  lines.push(`# ${intervention.title}\n`);
  lines.push(`## Overview\n`);
  lines.push(`${intervention.overview}\n`);
  lines.push(`> **Proficiency Context:** ${intervention.bandContext}\n`);
  lines.push(`**Duration:** ${intervention.estimatedDuration} | **Group Size:** ${intervention.groupSize}\n`);
  lines.push(`---\n`);

  lines.push(`## Key Vocabulary\n`);
  lines.push(`| Word | Definition | Example |`);
  lines.push(`|------|-----------|---------|`);
  for (const v of intervention.vocabularyList) {
    lines.push(`| **${v.word}** | ${v.definition} | *${v.exampleSentence}* |`);
  }
  lines.push(``);

  lines.push(`## Sentence Scaffolds\n`);
  for (const s of intervention.sentenceScaffolds) {
    lines.push(`- ${s}`);
  }
  lines.push(``);

  lines.push(`## Activity Steps\n`);
  for (let i = 0; i < intervention.activitySteps.length; i++) {
    lines.push(`${i + 1}. ${intervention.activitySteps[i]}`);
  }
  lines.push(``);

  lines.push(`## Differentiation Notes\n`);
  lines.push(`${intervention.differentiationNotes}\n`);

  lines.push(`## Teacher Guidance\n`);
  lines.push(`${intervention.teacherGuidance}\n`);

  return lines.join("\n");
}

export function interventionToHTML(intervention: InterventionOutput): string {
  const parts: string[] = [];

  parts.push(`<h1>${intervention.title}</h1>`);

  parts.push(`<h2>Overview</h2>`);
  parts.push(`<p>${intervention.overview}</p>`);

  parts.push(`<blockquote><p><strong>Proficiency Context:</strong> ${intervention.bandContext}</p></blockquote>`);

  parts.push(`<p><strong>Duration:</strong> ${intervention.estimatedDuration} &nbsp;|&nbsp; <strong>Group Size:</strong> ${intervention.groupSize}</p>`);

  parts.push(`<hr>`);

  parts.push(`<h2>Key Vocabulary</h2>`);
  parts.push(`<ul>`);
  for (const v of intervention.vocabularyList) {
    parts.push(`<li><strong>${v.word}</strong> — ${v.definition}. <em>${v.exampleSentence}</em></li>`);
  }
  parts.push(`</ul>`);

  parts.push(`<h2>Sentence Scaffolds</h2>`);
  parts.push(`<ol>`);
  for (const s of intervention.sentenceScaffolds) {
    parts.push(`<li>${s}</li>`);
  }
  parts.push(`</ol>`);

  parts.push(`<h2>Activity Steps</h2>`);
  parts.push(`<ol>`);
  for (let i = 0; i < intervention.activitySteps.length; i++) {
    parts.push(`<li>${intervention.activitySteps[i]}</li>`);
  }
  parts.push(`</ol>`);

  parts.push(`<h2>Differentiation Notes</h2>`);
  parts.push(`<p>${intervention.differentiationNotes}</p>`);

  parts.push(`<h2>Teacher Guidance</h2>`);
  parts.push(`<p>${intervention.teacherGuidance}</p>`);

  return parts.join("");
}

export async function simulateStreaming(
  text: string,
  onChunk: (chunk: string) => void,
  speed: number = 8
): Promise<void> {
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));

  const chunks = text.match(/.{1,3}/g) || [];
  for (const chunk of chunks) {
    onChunk(chunk);
    await new Promise((r) => setTimeout(r, speed + Math.random() * speed));
  }
}
