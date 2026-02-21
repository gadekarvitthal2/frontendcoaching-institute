export interface Course {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Student {
  name: string;
  mobile: string;
  email: string;
  wallet: number;
  courses: Course[];
}
