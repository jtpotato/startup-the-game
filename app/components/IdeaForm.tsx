"use client";

import React, { useState, useImperativeHandle, forwardRef } from "react";
import { StartupIdea } from "../page";

interface IdeaFormProps {
  isLocked: boolean;
  idea: StartupIdea;
  setIdea: React.Dispatch<React.SetStateAction<StartupIdea>>;
  submitIdea: (idea: StartupIdea) => void;
}

export interface IdeaFormHandle {
  clearForm: () => void;
}

const IdeaForm = forwardRef<IdeaFormHandle, IdeaFormProps>(
  ({ isLocked, idea, setIdea, submitIdea }, ref) => {
    const clearForm = () => {
      setIdea({
        name: "",
        description: "",
        problem: "",
        pitch: "",
        productType: "",
        targetAudience: "",
        timestamp: 0,
      });
    };

    useImperativeHandle(ref, () => ({
      clearForm,
    }));

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!isLocked) {
        submitIdea(idea);
        clearForm();
      }
    };

    return (
      <div
        className={`p-6 border border-white/5 rounded-lg shadow-lg bg-gray-600/5 w-full ${
          isLocked ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <h3 className="text-2xl font-bold mb-6 text-purple-200">
          Your Startup Idea Details
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-lg font-medium text-purple-200 mb-1"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              value={idea.name}
              onChange={(e) => setIdea({ ...idea, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLocked}
              required
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-lg font-medium text-purple-200 mb-1"
            >
              Description/What it does
            </label>
            <textarea
              id="description"
              value={idea.description}
              onChange={(e) =>
                setIdea({ ...idea, description: e.target.value })
              }
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLocked}
              required
            ></textarea>
          </div>
          <div>
            <label
              htmlFor="problem"
              className="block text-lg font-medium text-purple-200 mb-1"
            >
              What problem does it solve?
            </label>
            <textarea
              id="problem"
              value={idea.problem}
              onChange={(e) => setIdea({ ...idea, problem: e.target.value })}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLocked}
              required
            ></textarea>
          </div>
          <div>
            <label
              htmlFor="pitch"
              className="block text-lg font-medium text-purple-200 mb-1"
            >
              Elevator Pitch
            </label>
            <textarea
              id="pitch"
              value={idea.pitch}
              onChange={(e) => setIdea({ ...idea, pitch: e.target.value })}
              rows={2}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLocked}
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className={`w-full py-3 px-6 rounded-md text-white font-bold text-lg ${
              isLocked
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={isLocked}
          >
            Submit Idea
          </button>
        </form>
      </div>
    );
  }
);

IdeaForm.displayName = "IdeaForm";

export default IdeaForm;
