export interface ExercisesProps {
  id: number;
  name: string;
  nameEn: string;
  category: string;
  categoryName: string;
  equipmentName: string;
  targetMuscles: string[];
  type: string;
}

export interface ExerciseSetProps {
  weight?: number;
  reps?: number;
}
