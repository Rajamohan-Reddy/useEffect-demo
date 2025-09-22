import React from "react";
import { useEffect, useState } from "react";

function ShowClock() {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setDate(new Date());
    }, 1000);
    console.log(`Set Interval Executed ${date}`);
    return () => {
      clearInterval(timerId);
      console.log("clean up function is activated");
    };
  }, []);

  return (
    <div>
      <h1>Time : {date.toLocaleTimeString()} </h1>
    </div>
  );
}

export default ShowClock;
