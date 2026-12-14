import getCountdown from "./utils/countdown";

function App() {
  const remainingDays = getCountdown();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <h1 className="text-5xl font-bold text-white">
        {remainingDays}{" "}
        <span className="text-xl font-light">Days Remaining</span>
      </h1>
    </div>
  );
}

export default App;
