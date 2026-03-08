import { useState, useCallback } from "react";
import useKeydown from "./hooks/useKeydown";
import Count from "./Count";
import ButtonContainer from "./ButtonContainer";
import CountButton from "./CountButton";
import ResetButton from "./ResetButton";
import Title from "./Title";

export default function Card() {
  const [count, setCount] = useState(0);
  const locked = count === 5 ? true : false;

  const handleIncrement = useCallback(() => {
    setCount((prev) => Math.min(prev + 1, 5));
  }, []);

  const handleDecrement = () => {
    setCount((prev) => Math.max(prev - 1, 0));
  };
  const handleReset = () => {
    setCount(0);
  };

  useKeydown("Space", handleIncrement);

  // useEffect(() => {
  //   const handleKeydown = (event) => {
  //     if (event.code === "Space") {
  //       const newCount = count + 1;
  //       if (newCount > 5) {
  //         setCount(5);
  //         return;
  //       }
  //       setCount(newCount);
  //     }
  //   };

  //   window.addEventListener("keydown", handleKeydown);

  //   return () => {
  //     window.removeEventListener("keydown", handleKeydown);
  //   };
  // }, [count]);

  return (
    <div className={`card ${locked ? "card--limit" : ""}`}>
      <Title locked={locked} />
      <Count count={count} />
      <ResetButton onReset={handleReset} />
      <ButtonContainer>
        <CountButton type="minus" onClick={handleDecrement} locked={locked} />
        <CountButton type="plus" onClick={handleIncrement} locked={locked} />
      </ButtonContainer>
    </div>
  );
}
