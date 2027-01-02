import SubHeader from "@main-components/common/SubHeader";
import RoutineForm from "@main-components/routine/RoutineForm";

const CreateRoutine = () => {
  return (
    <div className="pb-32.5">
      <SubHeader title="루틴 만들기" />
      <RoutineForm />
    </div>
  );
};

export default CreateRoutine;
