import { create } from "zustand";
import type { ExerciseSetProps } from "@type/exercises";

interface ExerciseRoutine {
  exerciseId: number;
  sets: ExerciseSetProps[];
}

interface RoutineState {
  exerciseIds: number[];
  exerciseRoutines: ExerciseRoutine[];
  addExercise: (id: number) => void;
  setExercise: (ids: number[]) => void;
  removeExercise: (id: number) => void;
  isSelected: (id: number) => boolean;
  setSelectedExercises: (ids: number[]) => void;
  resetExercises: () => void;
  setExerciseSets: (exerciseId: number, sets: ExerciseSetProps[]) => void;
}

export const useRoutineStore = create<RoutineState>((set, get) => ({
  exerciseIds: [],
  exerciseRoutines: [],
  addExercise: (id) =>
    set((state) => ({
      exerciseIds: state.exerciseIds.includes(id) ? state.exerciseIds : [...state.exerciseIds, id],
    })),
  setExercise: (ids) => set(() => ({ exerciseIds: ids })),
  removeExercise: (id) =>
    set((state) => ({
      exerciseIds: state.exerciseIds.filter((exerciseId) => exerciseId !== id),
    })),
  isSelected: (id) => get().exerciseIds.includes(id),
  setSelectedExercises: (ids) => set({ exerciseIds: ids }),
  resetExercises: () => set({ exerciseIds: [] }),
  setExerciseSets: (exerciseId, sets) =>
    set((state) => {
      const exists = state.exerciseRoutines.some((routine) => routine.exerciseId === exerciseId);

      return {
        exerciseRoutines: exists
          ? state.exerciseRoutines.map((routine) =>
              routine.exerciseId === exerciseId ? { ...routine, sets } : routine
            )
          : [...state.exerciseRoutines, { exerciseId, sets }],
      };
    }),
}));
