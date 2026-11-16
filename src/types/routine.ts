export interface RoutineItemProps {
  id: number;
  name: string;
  totalExercises: number;
  totalSets: number;
  createdAt: Date;
}

export interface RoutineDBProps {
  id: number;
  name: string;
  createdAt: Date;
}

export interface ExerciseDBProps {
  id: number;
  order: number;
  exerciseId: number;
  routineId: number;
}

export interface ExerciseSetsDBProps {
  id: number;
  setNumber: number;
  weight: number;
  reps: number;
  exerciseId: number;
}
