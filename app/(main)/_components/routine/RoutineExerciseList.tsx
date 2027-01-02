"use client";

import { Fragment, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { DragDropProvider, PointerSensor, KeyboardSensor } from "@dnd-kit/react";
import { useSortable, isSortable } from "@dnd-kit/react/sortable";
import { PointerActivationConstraints } from "@dnd-kit/dom";
import Image from "next/image";
import { formatRange } from "@utils/formatRange";

import type { FieldArrayWithId } from "react-hook-form";
import type { DragEndEvent } from "@dnd-kit/react";
import type { RoutineFormValues, RoutineExerciseSet } from "./RoutineForm";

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

const sensors = [
  PointerSensor.configure({
    activationConstraints: (event) => {
      if (event.pointerType === "touch") {
        return [
          new PointerActivationConstraints.Delay({
            value: 100,
            tolerance: 8,
          }),
        ];
      }

      return undefined;
    },
  }),
  KeyboardSensor,
];

const RoutineExerciseItem = ({ exercise, index, onRemove }: RoutineExerciseItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const { name } = exercise;

  const { register } = useFormContext<RoutineFormValues>();
  const sets: RoutineExerciseSet[] = useWatch({
    name: `exercises.${index}.sets`,
  });
  const { ref, handleRef, isDragging } = useSortable({
    id: exercise.id,
    index,
  });

  const weightRange = formatRange(sets.map((set) => set.weight).filter(Number.isFinite));
  const repsRange = formatRange(sets.map((set) => set.reps).filter(Number.isFinite));

  return (
    <div
      className={`w-full rounded-card border border-border bg-white px-5 py-3 shadow-[0_4px_12px_rgba(15,23,42,0.06)] ${isDragging ? "shadow-[0_8px_24px_rgba(15,23,42,0.16)]" : "shadow-[0_4px_12px_rgba(15,23,42,0.06)]"}`}
      ref={ref}
    >
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center">
          <span className="mr-3 flex size-7 shrink-0 items-center justify-center rounded-lg bg-background-light text-[0.8125rem] leading-none font-extrabold text-secondary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="mb-1.25 truncate text-[1.125rem] leading-5.5 font-extrabold">{name}</p>
            <p className="text-[0.875rem]/[1.125rem] font-medium text-secondary">
              {sets.length}세트 · {weightRange}kg · {repsRange}회
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            ref={handleRef}
            className="flex size-8 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
          >
            <Image
              src="/images/icon/routine_move.svg"
              alt=""
              width={16}
              height={16}
              draggable={false}
              className="pointer-events-none"
            />
          </button>
          <button
            type="button"
            className="flex size-8 items-center justify-center"
            onClick={onRemove}
          >
            <Image src="/images/icon/routine_remove.svg" alt="" width={18} height={18} />
          </button>
          <button
            type="button"
            className="flex size-8 items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Image
              src="/images/icon/arrow_right_gray.svg"
              alt=""
              width={18}
              height={18}
              className={`transition-transform ${isOpen ? "-rotate-90" : "rotate-90"}`}
            />
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="mt-3 grid grid-cols-[46px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-t border-border pt-3">
          <p className="text-[0.75rem] leading-none font-medium text-[#64748B]">세트</p>
          <p className="text-[0.75rem] leading-none font-medium text-[#64748B]">무게</p>
          <p className="text-[0.75rem] leading-none font-medium text-[#64748B]">횟수</p>
          {sets.map((_, setIndex) => (
            <Fragment key={setIndex}>
              <p className="text-[0.8125rem] leading-none font-bold text-secondary">
                {setIndex + 1}세트
              </p>
              <div className="relative">
                <input
                  type="text"
                  className="h-11 w-full min-w-0 rounded-[10px] border border-border bg-background px-3 text-[0.875rem] leading-none font-medium"
                  {...register(`exercises.${index}.sets.${setIndex}.weight`, {
                    valueAsNumber: true,
                  })}
                />
                <p className="absolute top-1/2 right-3 -translate-y-1/2 transform text-[0.75rem] leading-none font-medium text-[#64748B]">
                  kg
                </p>
              </div>
              <div className="relative">
                <input
                  type="text"
                  className="h-11 w-full min-w-0 rounded-[10px] border border-border bg-background px-3 text-[0.875rem] leading-none font-medium"
                  {...register(`exercises.${index}.sets.${setIndex}.reps`, {
                    valueAsNumber: true,
                  })}
                />
                <p className="absolute top-1/2 right-3 -translate-y-1/2 transform text-[0.75rem] leading-none font-medium text-[#64748B]">
                  회
                </p>
              </div>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

const RoutineExerciseList = ({ fields, onRemove, onMove }: RoutineExerciseListProps) => {
  const handleDragEnd = (event: DragEndEvent) => {
    const {
      canceled,
      operation: { source },
    } = event;

    if (canceled) return;
    if (isSortable(source)) {
      const from = source.initialIndex;
      const to = source.index;

      if (from !== to) {
        onMove(from, to);
      }
    }
  };

  return (
    <DragDropProvider sensors={sensors} onDragEnd={handleDragEnd}>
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
    </DragDropProvider>
  );
};

export default RoutineExerciseList;
