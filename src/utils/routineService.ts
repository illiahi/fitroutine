import { getAllRoutine } from "@database/services/routineDB";
import { getExercises } from "@database/services/exerciseDB";
import { getExerciseSets } from "@database/services/exerciseSetDB";

import type { RoutineItemProps } from "@type/routine";

export const getRoutineList = async (): Promise<RoutineItemProps[]> => {
  const routines = await getAllRoutine();

  return Promise.all(
    routines.map(async (routine) => {
      const exercises = await getExercises(routine.id);
      const exerciseSets = await Promise.all(
        exercises.map((exercise) => getExerciseSets(exercise.id))
      );
      const totalSets = exerciseSets.reduce((total, sets) => total + sets.length, 0);

      return {
        id: routine.id,
        name: routine.name,
        totalExercises: exercises.length,
        totalSets,
        createdAt: routine.createdAt,
      };
    })
  );
};
