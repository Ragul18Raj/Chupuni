/* The departments courses belong to. `id` is stored on each course and is
   also the middle part of every register ID (CHU-<id>-<year>-<number>). */
export const DEPARTMENTS = [
  { id: 'DS', name: 'Data Science' },
  { id: 'CSE', name: 'Computer Science & Engineering' },
  { id: 'IT', name: 'Information Technology' },
  { id: 'ECE', name: 'Electronics & Communication' },
  { id: 'EEE', name: 'Electrical & Electronics' },
  { id: 'CIVIL', name: 'Civil Engineering' },
  { id: 'MECH', name: 'Mechanical Engineering' },
  { id: 'CSBS', name: 'CS & Business Systems' },
  { id: 'GEN', name: 'General' },
];

export const DEPARTMENT_IDS = DEPARTMENTS.map(d => d.id);
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
