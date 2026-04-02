import jsPDF from "jspdf";
import type { LearnerProfile, LearnerProfileInputs } from "./learner-profiles";

export function generateLearnerProfilePdf(
  profile: LearnerProfile,
  inputs: LearnerProfileInputs,
): string {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pw = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentW = pw - margin * 2;
  let y = 0;

  const navy = [48, 55, 68] as const;
  const slate = [94, 103, 136] as const;
  const periwinkle = [134, 152, 242] as const;
  const olive = [163, 177, 89] as const;
  const white = [255, 255, 255] as const;

  function checkPage(needed: number) {
    if (y + needed > doc.internal.pageSize.getHeight() - 15) {
      doc.addPage();
      y = 20;
    }
  }

  function sectionHeading(text: string) {
    checkPage(16);
    y += 6;
    doc.setFillColor(215, 226, 255);
    doc.roundedRect(margin, y, contentW, 9, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...navy);
    doc.text(text, margin + 4, y + 6.5);
    y += 14;
  }

  function wrappedText(
    text: string,
    x: number,
    maxW: number,
    fontSize: number,
    style: string,
    color: readonly [number, number, number],
  ) {
    doc.setFont("helvetica", style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxW);
    for (const line of lines) {
      checkPage(6);
      doc.text(line, x, y);
      y += fontSize * 0.45 + 1;
    }
  }

  // Header
  doc.setFillColor(...periwinkle);
  doc.rect(0, 0, pw, 52, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...white);
  doc.text("FlashAcademy\u00AE", margin, 14);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("L E A R N E R   P R O F I L E", margin, 22);
  doc.setFontSize(22);
  doc.text(profile.language, margin, 34);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    "Language background and teaching strategies for EAL learners",
    margin,
    42,
  );
  doc.setFontSize(8);
  doc.text(
    `${inputs.proficiencyLevel}  |  ${inputs.yearGroup}  |  ${inputs.schoolContext}`,
    margin,
    49,
  );

  y = 60;

  // Language Facts
  sectionHeading("Language Facts");
  const facts = [
    ["Language Family", profile.languageFamily],
    ["Native Speakers", profile.nativeSpeakers],
    ["Script", profile.script],
    ["Grammatical Complexity", profile.grammaticalComplexity],
    ["UK Context", profile.ukContext],
  ];
  for (const [label, value] of facts) {
    checkPage(10);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(...slate);
    doc.text(label.toUpperCase(), margin + 2, y);
    y += 3.5;
    wrappedText(value, margin + 2, contentW - 4, 9, "normal", navy);
    y += 2;
  }

  // Pronunciation
  sectionHeading("Pronunciation");
  profile.pronunciation.forEach((item, i) => {
    checkPage(22);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...periwinkle);
    doc.text(`${i + 1}`, margin + 2, y);
    doc.setTextColor(...navy);
    doc.text(item.title, margin + 9, y);
    y += 5;
    wrappedText(`Example: ${item.example}`, margin + 9, contentW - 11, 8.5, "normal", slate);
    y += 1;
    wrappedText(`Tip: ${item.tip}`, margin + 9, contentW - 11, 8.5, "italic", olive);
    y += 4;
  });

  // Grammar
  sectionHeading("Grammar");
  profile.grammar.forEach((item, i) => {
    checkPage(30);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...periwinkle);
    doc.text(`${i + 1}`, margin + 2, y);
    doc.setTextColor(...navy);
    doc.text(item.title, margin + 9, y);
    y += 5.5;

    doc.setFillColor(254, 242, 242);
    doc.roundedRect(margin + 9, y - 3.5, contentW / 2 - 8, 10, 1.5, 1.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(220, 80, 80);
    doc.text("INCORRECT", margin + 11, y - 0.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(160, 40, 40);
    const incLines = doc.splitTextToSize(item.incorrect, contentW / 2 - 14);
    doc.text(incLines[0] || "", margin + 11, y + 3);

    const rightX = margin + contentW / 2 + 3;
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(rightX, y - 3.5, contentW / 2 - 8, 10, 1.5, 1.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(60, 160, 80);
    doc.text("CORRECT", rightX + 2, y - 0.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(30, 100, 50);
    const corLines = doc.splitTextToSize(item.correct, contentW / 2 - 14);
    doc.text(corLines[0] || "", rightX + 2, y + 3);
    y += 10;

    wrappedText(`Intervention: ${item.intervention}`, margin + 9, contentW - 11, 8.5, "normal", slate);
    y += 5;
  });

  // Vocabulary
  sectionHeading("Vocabulary");
  profile.vocabulary.forEach((item) => {
    checkPage(12);
    doc.setTextColor(...navy);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(3);
    doc.text("\u2022", margin + 2, y);
    wrappedText(item, margin + 6, contentW - 8, 8.5, "normal", navy);
    y += 2;
  });

  // Writing
  sectionHeading("Writing");
  profile.writing.forEach((item) => {
    checkPage(12);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(3);
    doc.setTextColor(...periwinkle);
    doc.text("\u2022", margin + 2, y);
    wrappedText(item, margin + 6, contentW - 8, 8.5, "normal", slate);
    y += 2;
  });

  // Cultural Notes
  sectionHeading("Cultural Notes");
  profile.culturalNotes.forEach((item) => {
    checkPage(12);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(3);
    doc.setTextColor(255, 181, 34);
    doc.text("\u2022", margin + 2, y);
    wrappedText(item, margin + 6, contentW - 8, 8.5, "normal", slate);
    y += 2;
  });

  // Classroom Strategies
  sectionHeading("Classroom Strategies");
  profile.classroomStrategies.forEach((item, i) => {
    checkPage(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...olive);
    doc.text(`${i + 1}`, margin + 2, y);
    wrappedText(item, margin + 9, contentW - 11, 8.5, "normal", navy);
    y += 3;
  });

  // Recommended Lessons
  sectionHeading("Recommended FlashAcademy\u00AE Lessons");
  profile.recommendedLessons.forEach((lesson, i) => {
    checkPage(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...periwinkle);
    doc.text(`${i + 1}`, margin + 2, y);
    doc.setTextColor(...navy);
    doc.text(lesson.title, margin + 9, y);
    y += 4;
    wrappedText(lesson.description, margin + 9, contentW - 11, 8, "normal", slate);
    y += 3;
  });

  // Footer
  checkPage(18);
  y += 4;
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, y, pw - margin, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...slate);
  const footerText = `This profile was generated by FlashAcademy\u00AE to support teachers working with ${profile.language}-speaking EAL learners. Always adapt strategies to the individual learner's needs, experiences, and personality.`;
  const footerLines = doc.splitTextToSize(footerText, contentW);
  doc.text(footerLines, margin, y);
  y += footerLines.length * 3.5 + 3;
  doc.setTextColor(...periwinkle);
  doc.setFontSize(7);
  doc.text(
    "Created by the FlashAcademy\u00AE Education Team \u2014 edu.flashacademy.com",
    margin,
    y,
  );

  const blob = doc.output("blob");
  return URL.createObjectURL(blob);
}
