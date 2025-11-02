import React from "react";
import { StartupIdea } from "../page";

interface SubmittedIdeasListProps {
  ideas: StartupIdea[];
}

export default function SubmittedIdeasList({ ideas }: SubmittedIdeasListProps) {
  if (ideas.length === 0) {
    return (
      <p className="text-blue-100">
        No ideas submitted yet. Spin the wheels to get started!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {ideas.map((idea, index) => (
        <div
          key={index}
          className="p-4 border rounded-lg shadow-sm bg-white-200"
        >
          <h3 className="text-xl font-semibold text-purple-200">{idea.name}</h3>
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
  );
}
