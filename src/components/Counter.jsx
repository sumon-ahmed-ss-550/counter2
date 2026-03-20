import { useState } from "react";

function Counter() {
  const [single, setSingle] = useState(0);
  const singleOne = () => {
    setSingle(single + 1);
  };
  const singleTwo = () => {
    setSingle(single + 2);
  };
  const singleThree = () => {
    setSingle(single + 3);
  };
  const singleFour = () => {
    setSingle(single + 4);
  };
  const singleSix = () => {
    setSingle(single + 6);
  };
  const itemReset = () => {
    setSingle(0);
  };

  return (
    <div>
      <h1>Score counter</h1>
      <strong>{single}</strong>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "24px",
        }}
      >
        <button onClick={singleOne} className="btn">
          Single-1
        </button>
        <button onClick={singleTwo} className="btn">
          Single-2
        </button>
        <button onClick={singleThree} className="btn">
          Single-3
        </button>
        <button onClick={singleFour} className="btn">
          Four
        </button>
        <button onClick={singleSix} className="btn">
          Six
        </button>
        <button onClick={itemReset} className="btn">
          Reset
        </button>
      </div>
    </div>
  );
}
export default Counter;
