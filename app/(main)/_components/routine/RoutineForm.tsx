"use client";

import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import RoutineExerciseList from "./RoutineExerciseList";
import PrimaryButton from "@components/common/PrimaryButton";

export interface RoutineExerciseSet {
  weight: number;
  reps: number;
}

export interface RoutineExercise {
  name: string;
  sets: RoutineExerciseSet[];
}

export interface RoutineFormValues {
  name: string;
  exercises: RoutineExercise[];
}

const tmpData: RoutineExercise[] = [
  {
    name: "벤치프레스",
    sets: [
      { weight: 60, reps: 10 },
      { weight: 60, reps: 10 },
      { weight: 60, reps: 8 },
    ],
  },
  {
    name: "인클라인 벤치프레스",
    sets: [
      { weight: 40, reps: 12 },
      { weight: 40, reps: 12 },
      { weight: 40, reps: 8 },
    ],
  },
  {
    name: "딥스",
    sets: [
      { weight: 40, reps: 12 },
      { weight: 40, reps: 12 },
      { weight: 40, reps: 10 },
    ],
  },
  {
    name: "케이블 플라이",
    sets: [
      { weight: 16, reps: 15 },
      { weight: 16, reps: 15 },
      { weight: 16, reps: 12 },
    ],
  },
  {
    name: "케이블 푸시다운",
    sets: [
      { weight: 20, reps: 15 },
      { weight: 20, reps: 15 },
      { weight: 20, reps: 10 },
    ],
  },
];

const RoutineForm = () => {
  const methods = useForm<RoutineFormValues>({
    defaultValues: {
      name: "",
      exercises: tmpData,
    },
  });
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = methods;
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "exercises",
  });

  const onSubmit = (data: RoutineFormValues) => {
    console.log(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-5 w-full rounded-2xl border border-border bg-white px-4.5 py-4">
          <label
            className="mb-3 text-[0.8125rem] leading-none font-medium text-[#64748b]"
            htmlFor="routine-name"
          >
            루틴 이름
          </label>
          <input
            type="text"
            {...register("name", {
              required: "루틴 이름을 입력해주세요.",
              maxLength: {
                value: 10,
                message: "루틴 이름은 최대 10자까지 입력 가능합니다.",
              },
            })}
            id="routine-name"
            className="w-full border-b border-border pb-1.25 text-[1.125rem] leading-none font-extrabold outline-none"
          />
        </div>
        <RoutineExerciseList fields={fields} onRemove={remove} onMove={move} />
        <button
          type="button"
          className="mt-3 flex h-12 w-full items-center justify-center rounded-button border border-border bg-white"
        >
          <span className="inline-block size-5 bg-[#475569] mask-[url('/images/icon/plus.svg')] mask-contain mask-center mask-no-repeat" />
          <span className="ml-1.5 text-[0.875rem] leading-none font-bold text-secondary">
            운동 추가
          </span>
        </button>
        <div className="fixed right-0 bottom-0 left-0 border-t border-border bg-white px-5 py-4">
          <PrimaryButton type="submit" className="w-full">
            루틴 저장
          </PrimaryButton>
        </div>
      </form>
      {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>}
    </FormProvider>
  );
};

export default RoutineForm;
