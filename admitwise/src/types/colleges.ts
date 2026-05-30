export interface College {
  id: number;
  name: string;
  city: string;
  state: string;
  emoji: string;
  type: string;
  stream: string;
  nirf: number;
  fees: number;
  rating: number;

  courses: string[];

  placements: {
    avg: number;
    high: number;
    companies: number;
  };

  exams: string[];
  chance: string;

  eligibility: string;
  scholarships: string[];

  website: string;

  color: string;
  textColor: string;
}