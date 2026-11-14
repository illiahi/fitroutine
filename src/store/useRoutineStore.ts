import { create } from "zustand";

interface RoutineState {
  exerciseIds: number[];
  addExercise: (id: number) => void;
  setExercise: (ids: number[]) => void;
  removeExercise: (id: number) => void;
  isSelected: (id: number) => boolean;
  setSelectedExercises: (ids: number[]) => void;
  resetExercises: () => void;
}

export const useRoutineStore = create<RoutineState>((set, get) => ({
  exerciseIds: [],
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
}));
