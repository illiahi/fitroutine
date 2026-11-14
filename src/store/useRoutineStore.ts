import { create } from "zustand";
import type { ExerciseSetProps } from "@type/exercises";

interface ExerciseRoutine {
  exerciseId: number;
  sets: ExerciseSetProps[];
}

interface RoutineState {
  exerciseRoutines: ExerciseRoutine[];
  routineName: string;
  setExerciseSets: (exerciseId: number, sets: ExerciseSetProps[]) => void;
  clearExerciseSets: () => void;
  setRoutineName: (name: string) => void;
  clearRoutineName: () => void;
}

export const useRoutineStore = create<RoutineState>((set, get) => ({
  exerciseRoutines: [],
  routineName: "",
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
  clearExerciseSets: () => set({ exerciseRoutines: [] }),
  setRoutineName: (name) => set({ routineName: name }),
  clearRoutineName: () => set({ routineName: "" }),
}));
