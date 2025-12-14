export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface MenuItem {
  name: string;
  description: string;
}

export interface MenuCourse {
  courseNumber: number;
  items: MenuItem[];
}

export interface WineStat {
  region: string;
  count: number;
}
