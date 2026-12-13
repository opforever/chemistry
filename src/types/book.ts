export type CognitiveLevel = 'K' | 'U' | 'A';

export type PedagogicalMode = 'both' | 'lecture' | 'notes';

export interface UnitSLO {
  code: string;
  statement: string;
  cognitive: CognitiveLevel;
}

export type NotebookItem =
  | {
      kind: 'definition';
      term: string;
      text: string;
    }
  | {
      kind: 'bullets';
      heading?: string;
      points: string[];
    }
  | {
      kind: 'equation';
      label?: string;
      latex: string;
      note?: string;
    }
  | {
      kind: 'chem-eq';
      left: string;
      condition?: string;
      right: string;
      highlight?: string;
    };

export type SectionBlock =
  | {
      type: 'lecture';
      title: string;
      paragraphs: string[];
      analogyTitle?: string;
      analogyPoints?: string[];
      keyTakeaways?: string[];
    }
  | {
      type: 'notebook';
      title: string;
      items: NotebookItem[];
    }
  | {
      type: 'diagram';
      figureNo: string;
      diagramId: string;
      title: string;
      caption: string;
    }
  | {
      type: 'trap';
      title: string;
      alerts: {
        label: string;
        issue: string;
        correction: string;
      }[];
    }
  | {
      type: 'worked-example';
      title: string;
      problem: string;
      steps: string[];
      answer: string;
    }
  | {
      type: 'table';
      tableNo: string;
      title: string;
      headers: string[];
      rows: string[][];
      caption?: string;
    };

export interface BookSection {
  id: string;
  sectionCode: string;
  title: string;
  sloRefs: string[];
  blocks: SectionBlock[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamQuestion {
  type: 'SRQ' | 'ERQ';
  marks: number;
  question: string;
  modelAnswer: string[];
}

export interface IndexEntryRef {
  term: string;
  subterm?: string;
  sectionId: string;
}

export interface BookUnit {
  unitNumber: number;
  domain: string;
  title: string;
  subtitle: string;
  overview: string;
  slos: UnitSLO[];
  excludedFormativeOrPba: string[];
  sections: BookSection[];
  masterSummary: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  quiz: QuizQuestion[];
  examQuestions: ExamQuestion[];
  indexTerms: IndexEntryRef[];
}
