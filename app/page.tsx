"use client";

import React, { useRef } from "react";
import IdeaForm, { IdeaFormHandle } from "./components/IdeaForm";
import {
  initialProductTypes,
  initialTargetAudiences,
} from "@/app/defaults.json";
import WheelsSection from "./components/WheelsSection";
import StartupPrompt from "./components/StartupPrompt";
import TimerSection from "./components/TimerSection";
import SubmittedIdeasList from "./components/SubmittedIdeasList";
import IdeasActions from "./components/IdeasActions";
import { useStartupGame } from "./hooks/useStartupGame";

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
  const ideaFormRef = useRef<IdeaFormHandle>(null);
  const {
    selectedProductType,
    selectedTargetAudience,
    ideaFormLocked,
    submittedIdeas,
    brainstormTime,
    elevatorPitchTime,
    idea,
    setIdea,
    handleSpinProductType,
    handleSpinTargetAudience,
    submitIdea,
    clearIdeas,
    downloadIdeas,
  } = useStartupGame();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between p-8 bg-background z-0">
      {/* background image at ~5% opacity */}
      <img
        src="https://media-cldnry.s-nbcnews.com/image/upload/t_nbcnews-fp-1200-630,f_auto,q_auto:best/rockcms/2024-01/240111-sam-altman-oliver-mulherin-marriage-kh-263e53.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-[0.005] -z-10"
      />

      <div className="z-0 w-4xl m-auto">
        <h1 className="text-5xl font-extrabold mb-10 text-foreground text-center">
          Startup: The Game
        </h1>

        <WheelsSection
          productTypes={initialProductTypes}
          targetAudiences={initialTargetAudiences}
          onSpinProductType={handleSpinProductType}
          onSpinTargetAudience={handleSpinTargetAudience}
        />

        {selectedProductType && selectedTargetAudience && (
          <div className="mb-8">
            <StartupPrompt
              productType={selectedProductType}
              targetAudience={selectedTargetAudience}
            />
            <TimerSection
              brainstormTime={brainstormTime}
              elevatorPitchTime={elevatorPitchTime}
            />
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
          <SubmittedIdeasList ideas={submittedIdeas} />
          <IdeasActions onClear={clearIdeas} onDownload={downloadIdeas} />
        </div>
      </div>
    </main>
  );
}
