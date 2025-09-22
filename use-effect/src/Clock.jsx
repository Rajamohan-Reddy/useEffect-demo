import React, { useEffect, useState } from "react";
import ShowClock from "./ShowClock";

function Clock() {
  const [view, setView] = useState(true);

  return (
    <div>
      <button
        onClick={() => {
          setView((prev) => !prev);
        }}
      >
        Show OR Hide
      </button>
      {view && <ShowClock></ShowClock>}
    </div>
  );
}

export default Clock;
