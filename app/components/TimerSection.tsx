import React from "react";
import Timer from "./Timer";

interface TimerSectionProps {
  brainstormTime: number;
  elevatorPitchTime: number;
}

export default function TimerSection({
  brainstormTime,
  elevatorPitchTime,
}: TimerSectionProps) {
  return (
    <div className="text-center mb-4">
      {brainstormTime > 0 && (
        <>
          <p>Brainstorm:</p>
          <Timer time={brainstormTime} />
        </>
      )}
      {elevatorPitchTime > 0 && (
        <>
          <p>Write everything down!</p>
          <Timer time={elevatorPitchTime} />
        </>
      )}
    </div>
  );
}
