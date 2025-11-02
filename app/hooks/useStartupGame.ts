import { useState, useEffect, useRef } from "react";
import { StartupIdea } from "../page";

export function useStartupGame() {
  const [selectedProductType, setSelectedProductType] = useState<string | null>(
    null
  );
  const [selectedTargetAudience, setSelectedTargetAudience] = useState<
    string | null
  >(null);
  const [ideaFormLocked, setIdeaFormLocked] = useState<boolean>(true);
  const [submittedIdeas, setSubmittedIdeas] = useState<StartupIdea[]>([]);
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

  // Load ideas from localStorage on mount
  useEffect(() => {
    const loadIdeas = () => {
      const storedIdeas = localStorage.getItem("startupIdeas");
      if (storedIdeas) {
        setSubmittedIdeas(JSON.parse(storedIdeas));
      }
    };
    loadIdeas();
  }, []);

  // Save ideas to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("startupIdeas", JSON.stringify(submittedIdeas));
  }, [submittedIdeas]);

  const triggerElevatorPitchTime = () => {
    setElevatorPitchTime(5 * 60);
    const intervalId = setInterval(() => {
      setElevatorPitchTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    setTimeout(() => {
      clearInterval(intervalId);
      setIdeaFormLocked(true);
      submitIdea(ideaRef.current);
    }, 5 * 60 * 1000);
  };

  const possibleTriggerBrainstormTime = () => {
    if (selectedProductType && selectedTargetAudience) {
      setBrainstormTime(15);
      const intervalId = setInterval(() => {
        setBrainstormTime((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      setTimeout(() => {
        clearInterval(intervalId);
        setIdeaFormLocked(false);
        triggerElevatorPitchTime();
      }, 15 * 1000);
    }
  };

  useEffect(() => {
    possibleTriggerBrainstormTime();
  }, [selectedProductType, selectedTargetAudience]);

  const handleSpinProductType = (item: string) => {
    setSelectedProductType(item);
    setIdea((prev) => ({ ...prev, productType: item }));
  };

  const handleSpinTargetAudience = (item: string) => {
    setSelectedTargetAudience(item);
    setIdea((prev) => ({ ...prev, targetAudience: item }));
  };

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

  return {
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
  };
}
