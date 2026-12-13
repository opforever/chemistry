import { BOOK_UNITS } from '../data/bookCatalog';

export interface UnitQualityReport {
  unitNumber: number;
  title: string;
  summativeSloCount: number;
  coveredSloCount: number;
  uncoveredSlos: string[];
  sectionCount: number;
  lectureBlockCount: number;
  notebookBlockCount: number;
  diagramCount: number;
  workedExampleCount: number;
  trapAlertCount: number;
  quizCount: number;
  examQuestionCount: number;
  indexTermCount: number;
  latexSyntaxErrors: string[];
}

export function auditUnitQuality(unitNumber: number): UnitQualityReport {
  const unit = BOOK_UNITS.find((u) => u.unitNumber === unitNumber);
  if (!unit) {
    throw new Error(`Unit ${unitNumber} not found in BOOK_UNITS`);
  }

  const covered = new Set<string>();
  let lectureBlockCount = 0;
  let notebookBlockCount = 0;
  let diagramCount = 0;
  let workedExampleCount = 0;
  let trapAlertCount = 0;
  const latexSyntaxErrors: string[] = [];

  const checkBalancedMath = (text: string, ctx: string) => {
    const cleaned = text.replace(/\\\$/g, '');
    // Count unescaped $$ pairs first, then remaining $
    const withoutDisplay = cleaned.replace(/\$\$[\s\S]*?\$\$/g, '');
    const singleDollars = (withoutDisplay.match(/\$/g) || []).length;
    if (singleDollars % 2 !== 0) {
      latexSyntaxErrors.push(`Unbalanced $ delimiter in ${ctx}: "${text.slice(0, 80)}..."`);
    }
  };

  checkBalancedMath(unit.overview, `Unit ${unit.unitNumber} overview`);

  for (const sec of unit.sections) {
    for (const ref of sec.sloRefs) covered.add(ref);
    for (const blk of sec.blocks) {
      if (blk.type === 'lecture') {
        lectureBlockCount++;
        blk.paragraphs.forEach((p, i) => checkBalancedMath(p, `${sec.id} lecture p${i}`));
        blk.analogyPoints?.forEach((p, i) => checkBalancedMath(p, `${sec.id} analogy p${i}`));
        blk.keyTakeaways?.forEach((p, i) => checkBalancedMath(p, `${sec.id} takeaway p${i}`));
      } else if (blk.type === 'notebook') {
        notebookBlockCount++;
        for (const item of blk.items) {
          if (item.kind === 'definition') {
            checkBalancedMath(item.term, `${sec.id} def term`);
            checkBalancedMath(item.text, `${sec.id} def text`);
          } else if (item.kind === 'bullets') {
            item.points.forEach((pt, i) => checkBalancedMath(pt, `${sec.id} bullet ${i}`));
          } else if (item.kind === 'equation') {
            if (item.label) checkBalancedMath(item.label, `${sec.id} eq label`);
            if (item.note) checkBalancedMath(item.note, `${sec.id} eq note`);
          } else if (item.kind === 'chem-eq') {
            checkBalancedMath(item.left, `${sec.id} chem left`);
            checkBalancedMath(item.right, `${sec.id} chem right`);
            if (item.condition) checkBalancedMath(item.condition, `${sec.id} chem cond`);
            if (item.highlight) checkBalancedMath(item.highlight, `${sec.id} chem highlight`);
          }
        }
      } else if (blk.type === 'diagram') {
        diagramCount++;
        checkBalancedMath(blk.title, `${sec.id} diag title`);
        checkBalancedMath(blk.caption, `${sec.id} diag caption`);
      } else if (blk.type === 'worked-example') {
        workedExampleCount++;
        checkBalancedMath(blk.problem, `${sec.id} example problem`);
        blk.steps.forEach((s, i) => checkBalancedMath(s, `${sec.id} example step ${i}`));
        checkBalancedMath(blk.answer, `${sec.id} example answer`);
      } else if (blk.type === 'trap') {
        trapAlertCount++;
        blk.alerts.forEach((a, i) => {
          checkBalancedMath(a.issue, `${sec.id} trap issue ${i}`);
          checkBalancedMath(a.correction, `${sec.id} trap correction ${i}`);
        });
      } else if (blk.type === 'table') {
        blk.headers.forEach((h, i) => checkBalancedMath(h, `${sec.id} table h${i}`));
        blk.rows.forEach((r, ri) =>
          r.forEach((cell, ci) => checkBalancedMath(cell, `${sec.id} table r${ri}c${ci}`)),
        );
        if (blk.caption) checkBalancedMath(blk.caption, `${sec.id} table caption`);
      }
    }
  }

  unit.masterSummary.headers.forEach((h, i) =>
    checkBalancedMath(h, `Unit ${unit.unitNumber} masterSummary h${i}`),
  );
  unit.masterSummary.rows.forEach((r, ri) =>
    r.forEach((cell, ci) => checkBalancedMath(cell, `Unit ${unit.unitNumber} masterSummary r${ri}c${ci}`)),
  );

  for (const eq of unit.examQuestions) {
    checkBalancedMath(eq.question, `Unit ${unit.unitNumber} examQ`);
    eq.modelAnswer.forEach((line, i) => checkBalancedMath(line, `Unit ${unit.unitNumber} examAns ${i}`));
  }

  for (const q of unit.quiz) {
    checkBalancedMath(q.question, `Quiz ${q.id}`);
    q.options.forEach((o, i) => checkBalancedMath(o, `Quiz ${q.id} opt ${i}`));
    checkBalancedMath(q.explanation, `Quiz ${q.id} exp`);
  }

  const uncoveredSlos = unit.slos.map((s) => s.code).filter((c) => !covered.has(c));

  return {
    unitNumber: unit.unitNumber,
    title: unit.title,
    summativeSloCount: unit.slos.length,
    coveredSloCount: covered.size,
    uncoveredSlos,
    sectionCount: unit.sections.length,
    lectureBlockCount,
    notebookBlockCount,
    diagramCount,
    workedExampleCount,
    trapAlertCount,
    quizCount: unit.quiz.length,
    examQuestionCount: unit.examQuestions.length,
    indexTermCount: unit.indexTerms.length,
    latexSyntaxErrors,
  };
}
