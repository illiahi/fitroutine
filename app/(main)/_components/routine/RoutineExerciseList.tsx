import Image from "next/image";
import { formatRange } from "@utils/formatRange";

import type { FieldArrayWithId } from "react-hook-form";
import type { RoutineFormValues } from "./RoutineForm";

interface RoutineExerciseListProps {
  fields: FieldArrayWithId<RoutineFormValues, "exercises">[];
  onRemove: (index: number) => void;
  onMove: (from: number, to: number) => void;
}

interface RoutineExerciseItemProps {
  exercise: FieldArrayWithId<RoutineFormValues, "exercises">;
  index: number;
  onRemove: () => void;
}

const RoutineExerciseItem = ({ exercise, index, onRemove }: RoutineExerciseItemProps) => {
  const { name, sets } = exercise;
  const weightRange = formatRange(sets.map((set) => set.weight));
  const repsRange = formatRange(sets.map((set) => set.reps));

  return (
    <div className="flex w-full items-center justify-between rounded-card border border-border bg-white px-5 py-3 shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
      <div className="flex items-center">
        <span className="mr-3 flex size-7 items-center justify-center rounded-lg bg-background-light text-[0.8125rem] leading-none font-extrabold text-secondary">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <p className="mb-2.5 text-[1.125rem] leading-none font-extrabold">{name}</p>
          <p className="text-[0.875rem] leading-none font-medium text-secondary">
            {sets.length}세트 · {weightRange}kg · {repsRange}회
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button type="button" className="flex size-8 items-center justify-center">
          <Image src="/images/icon/routine_move.svg" alt="" width={16} height={16} />
        </button>
        <button
          type="button"
          className="flex size-8 items-center justify-center"
          onClick={onRemove}
        >
          <Image src="/images/icon/routine_remove.svg" alt="" width={18} height={18} />
        </button>
        <button type="button" className="flex size-8 items-center justify-center">
          <Image
            src="/images/icon/arrow_right_gray.svg"
            alt=""
            width={18}
            height={18}
            className="rotate-90"
          />
        </button>
      </div>
    </div>
  );
};

const RoutineExerciseList = ({ fields, onRemove, onMove }: RoutineExerciseListProps) => {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[1.125rem] leading-none font-extrabold">운동 목록</p>
        <span className="flex h-7 w-18.5 items-center justify-center rounded-[30px] bg-primary-light text-[0.8125rem] leading-none font-bold">
          {fields.length}개 운동
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <RoutineExerciseItem
            exercise={field}
            index={index}
            onRemove={() => onRemove(index)}
            key={field.id}
          />
        ))}
      </div>
    </div>
  );
};

export default RoutineExerciseList;
