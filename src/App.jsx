import React, { useEffect, useState } from "react";

function getClock() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

const App = () => {
  const [time, setTime] = useState(function () {
    return getClock();
  });

  let intervalId = setInterval(() => {
    setTime(getClock());
  }, 1000);

  function handleEnterFullScreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  // useEffect(function () {
  //   return clearInterval(intervalId);
  // }, [time]);
  return (
    <div className="bg-black h-screen text-white flex items-center justify-center">
      <button className="fixed top-4 right-4 text-3xl cursor-pointer" onClick={handleEnterFullScreen}>
        <i className="fa-solid fa-expand pointer-none:"></i>
      </button>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-9xl font-extrabold tracking-wider">{time} </h1>
      </div>
    </div>
  );
};

export default App;
