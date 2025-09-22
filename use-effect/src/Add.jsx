import React, { useEffect, useState } from "react";

function Add() {
  let storedHeight = localStorage.getItem("height");
  let storedWidth = localStorage.getItem("width");
  const [height, setHeight] = useState(
    storedHeight ? JSON.parse(storedHeight) : 100
  );
  const [width, setWidth] = useState(
    storedWidth ? JSON.parse(storedWidth) : 120
  );
  const [view, setView] = useState(true);
  useEffect(() => {
    console.log(view);
  }, [view]);

  useEffect(() => {
    console.log(height);
    localStorage.setItem("height", height);
  }, [height]);

  useEffect(() => {
    localStorage.setItem("width", width);
  }, [width]);
  return (
    <div>
      <div>
        <button
          onClick={() => {
            setView((prev) => !prev);
          }}
        >
          Show OR Hide
        </button>
      </div>
      {view && (
        <div>
          <div>
            <h1>{height + width}</h1>
          </div>
          <div>
            <button
              onClick={() => {
                setHeight((prev) => prev + 1);
              }}
            >
              Inc Height
            </button>
            <button
              onClick={() => {
                setHeight((prev) => prev - 1);
              }}
            >
              Dec Height
            </button>
          </div>
          <div>
            <button
              onClick={() => {
                setWidth((prev) => prev + 1);
              }}
            >
              Inc Width
            </button>
            <button
              onClick={() => {
                setWidth((prev) => prev - 1);
              }}
            >
              Dec Height
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Add;
