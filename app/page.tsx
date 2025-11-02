"use client";

import React, { useState, useEffect, useRef } from "react";
import Wheel from "./components/Wheel";
import IdeaForm, { IdeaFormHandle } from "./components/IdeaForm"; // Import IdeaForm and IdeaFormHandle
import {
  initialProductTypes,
  initialTargetAudiences,
} from "@/app/defaults.json";
import Timer from "./components/Timer";

export interface StartupIdea {
  name: string;
  description: string;
  problem: string;
  pitch: string;
  productType: string;
  targetAudience: string;
  timestamp: number;
}

export default function Home() {
  const [selectedProductType, setSelectedProductType] = useState<string | null>(
    null
  );
  const [selectedTargetAudience, setSelectedTargetAudience] = useState<
    string | null
  >(null);
  const [ideaFormLocked, setIdeaFormLocked] = useState<boolean>(true);
  const [submittedIdeas, setSubmittedIdeas] = useState<StartupIdea[]>([]);
  const ideaFormRef = useRef<IdeaFormHandle>(null);
  const [brainstormTime, setBrainstormTime] = useState<number>(0);
  const [elevatorPitchTime, setElevatorPitchTime] = useState<number>(0);
  const [idea, setIdea] = useState<StartupIdea>({
    name: "",
    description: "",
    problem: "",
    pitch: "",
    productType: "",
    targetAudience: "",
    timestamp: 0,
  });
  const ideaRef = useRef<StartupIdea>(idea);

  useEffect(() => {
    ideaRef.current = idea;
  }, [idea]);

  useEffect(() => {
    const loadIdeas = () => {
      const storedIdeas = localStorage.getItem("startupIdeas");
      if (storedIdeas) {
        setSubmittedIdeas(JSON.parse(storedIdeas));
      }
    };
    loadIdeas();
  }, []);

  useEffect(() => {
    // Save ideas to localStorage whenever submittedIdeas changes
    localStorage.setItem("startupIdeas", JSON.stringify(submittedIdeas));
  }, [submittedIdeas]);

  const handleSpinProductType = (item: string) => {
    setSelectedProductType(item);
    setIdea((prev) => ({ ...prev, productType: item }));
  };

  const handleSpinTargetAudience = (item: string) => {
    setSelectedTargetAudience(item);
    setIdea((prev) => ({ ...prev, targetAudience: item }));
  };

  const possibleTriggerBrainstormTime = () => {
    console.log(selectedProductType, selectedTargetAudience);
    if (selectedProductType && selectedTargetAudience) {
      setBrainstormTime(15);
      const intervalId = setInterval(() => {
        setBrainstormTime((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      // clear setInterval when time is up
      setTimeout(() => {
        clearInterval(intervalId);
        setIdeaFormLocked(false);
        triggerElevatorPitchTime();
      }, 15 * 1000);
    }
  };

  const triggerElevatorPitchTime = () => {
    // Similar logic can be applied here for elevator pitch time
    setElevatorPitchTime(5 * 60);
    const intervalId = setInterval(() => {
      setElevatorPitchTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    setTimeout(() => {
      clearInterval(intervalId);
      setIdeaFormLocked(true);
      submitIdea(ideaRef.current);
      // Submit the idea form automatically if needed
    }, 5 * 60 * 1000);
  };

  useEffect(() => {
    possibleTriggerBrainstormTime();
  }, [selectedProductType, selectedTargetAudience]);

  const submitIdea = (idea: StartupIdea) => {
    setSubmittedIdeas((prevIdeas) => [
      ...prevIdeas,
      { ...idea, timestamp: Date.now() },
    ]);
    setIdea({
      name: "",
      description: "",
      problem: "",
      pitch: "",
      productType: "",
      targetAudience: "",
      timestamp: 0,
    });
    setSelectedProductType(null);
    setSelectedTargetAudience(null);
    setIdeaFormLocked(true);
    setElevatorPitchTime(0);
  };

  const clearIdeas = () => {
    setSubmittedIdeas([]);
  };

  const downloadIdeas = () => {
    const summary = submittedIdeas
      .map(
        (idea, index) =>
          `--- Idea ${index + 1} ---
` +
          `Product Type: ${idea.productType}
` +
          `Target Audience: ${idea.targetAudience}
` +
          `Name: ${idea.name}
` +
          `Description: ${idea.description}
` +
          `Problem Solved: ${idea.problem}
` +
          `Elevator Pitch: ${idea.pitch}
` +
          `Timestamp: ${new Date(idea.timestamp).toLocaleString()}
`
      )
      .join("\n");

    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "startup_ideas_summary.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between p-8 bg-background z-0">
      {/* background image at ~5% opacity */}
      <img
        src="https://media-cldnry.s-nbcnews.com/image/upload/t_nbcnews-fp-1200-630,f_auto,q_auto:best/rockcms/2024-01/240111-sam-altman-oliver-mulherin-marriage-kh-263e53.jpg" // place image at /public/background.png or use full URL
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-[0.005] -z-10"
      />

      <div className="z-0 w-4xl m-auto">
        <h1 className="text-5xl font-extrabold mb-10 text-foreground text-center">
          Startup: The Game
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-10">
          <Wheel
            label="Product Type"
            initialItems={initialProductTypes}
            onSpin={handleSpinProductType}
          />
          <Wheel
            label="Target Audience"
            initialItems={initialTargetAudiences}
            onSpin={handleSpinTargetAudience}
          />
        </div>

        {selectedProductType && selectedTargetAudience && (
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-blue-200">
              Your Startup Idea:
            </h2>
            <p className="text-2xl text-blue-700 mt-2">
              <span className="font-semibold">{selectedProductType}</span> for{" "}
              <span className="font-semibold">{selectedTargetAudience}</span>
            </p>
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
        )}

        <div className="w-full mb-10 m-auto">
          <IdeaForm
            ref={ideaFormRef}
            isLocked={ideaFormLocked}
            idea={idea}
            setIdea={setIdea}
            submitIdea={submitIdea}
          />
        </div>

        <div className="w-full max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 text-blue-200">
            Submitted Ideas
          </h2>
          {submittedIdeas.length === 0 ? (
            <p className="text-blue-100">
              No ideas submitted yet. Spin the wheels to get started!
            </p>
          ) : (
            <div className="space-y-4">
              {submittedIdeas.map((idea, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-lg shadow-sm bg-white-200"
                >
                  <h3 className="text-xl font-semibold text-purple-200">
                    {idea.name}
                  </h3>
                  <p>
                    <strong>Product Type:</strong> {idea.productType}
                  </p>
                  <p>
                    <strong>Target Audience:</strong> {idea.targetAudience}
                  </p>
                  <p>
                    <strong>Description:</strong> {idea.description}
                  </p>
                  <p>
                    <strong>Problem:</strong> {idea.problem}
                  </p>
                  <p>
                    <strong>Pitch:</strong> {idea.pitch}
                  </p>
                  <p className="text-sm text-blue-200">
                    Submitted: {new Date(idea.timestamp).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-end space-x-4 mt-6">
            <button
              onClick={clearIdeas}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md"
            >
              Clear All Ideas
            </button>
            <button
              onClick={downloadIdeas}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
            >
              Download Ideas Summary
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
