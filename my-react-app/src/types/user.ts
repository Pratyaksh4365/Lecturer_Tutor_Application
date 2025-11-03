export interface Course {
  id: number;
  courseName: string;
  courseCode: string;
}

export interface Tutor{
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  dateJoined: Date;
  selections: number;
  applications: Array<ApplyForm>;
}

export interface Lecturer{
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  jobs: Array<Job>;
}

export interface Job{
  id: number;
  courseName: string;
  courseCode: string;
  courseDescription: string;
  lecturer: Lecturer;
  applications: Array<ApplyForm>;
  ranking?: Array<number>;
}

export interface ApplyForm{
  id: number;
  email: string;
  skills: Array<string>;
  academicCredentials: Array<string>;
  courses?: Array<Course>;
  description: string;
  status: string;
  availability: string;
  review?: string;
  comments?: string;
  job: Job;
  tutor: Tutor;
}





