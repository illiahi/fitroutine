import Image from "next/image";

import MainHeader from "@main-components/common/MainHeader";
import RoutineList from "@main-components/routine/RoutineList";
import PrimaryButton from "@components/common/PrimaryButton";

const Routine = () => {
  return (
    <>
      <MainHeader title="나의 루틴" description="총 5개의 루틴" />
      <div className="pb-14">
        <RoutineList />
      </div>
      <div className="fixed inset-x-0 bottom-16 z-90 bg-background px-5 py-3">
        <PrimaryButton href="/routine/create">
          <div className="flex items-center justify-center">
            <Image src="/images/icon/plus.svg" alt="plus" width={18} height={18} />
            <span className="ml-2">루틴 만들기</span>
          </div>
        </PrimaryButton>
      </div>
    </>
  );
};

export default Routine;
