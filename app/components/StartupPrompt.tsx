import React from "react";

interface StartupPromptProps {
  productType: string;
  targetAudience: string;
}

export default function StartupPrompt({
  productType,
  targetAudience,
}: StartupPromptProps) {
  return (
    <div className="text-center mb-4">
      <h2 className="text-3xl font-bold text-blue-200">Your Startup Idea:</h2>
      <p className="text-2xl text-blue-700 mt-2">
        <span className="font-semibold">{productType}</span> for{" "}
        <span className="font-semibold">{targetAudience}</span>
      </p>
    </div>
  );
}
