import AuthGuard from "@components/AuthGuard";

const HomePage = () => {
  return (
    <AuthGuard>
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold text-primary">FitRoutine</h1>

        <p className="font-thin">100 - 오늘의 운동 루틴</p>
        <p className="font-extralight">200 - 오늘의 운동 루틴</p>
        <p className="font-light">300 - 오늘의 운동 루틴</p>
        <p className="font-normal">400 - 오늘의 운동 루틴</p>
        <p className="font-medium">500 - 오늘의 운동 루틴</p>
        <p className="font-semibold">600 - 오늘의 운동 루틴</p>
        <p className="font-bold">700 - 오늘의 운동 루틴</p>
        <p className="font-extrabold">800 - 오늘의 운동 루틴</p>
        <p className="font-black">900 - 오늘의 운동 루틴</p>

        <button className="rounded-lg bg-primary px-6 py-3 font-semibold text-foreground">
          운동 시작
        </button>
      </div>
    </AuthGuard>
  );
};

export default HomePage;
