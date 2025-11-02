"use client";
import { useState } from "react";
import IdeaForm from "../components/IdeaForm";

function Test() {
  const [isLocked, setIsLocked] = useState(false);

  return (
    <>
      <IdeaForm isLocked={isLocked} onSubmit={(idea) => console.log(idea)} />
    </>
  );
}

export default Test;
