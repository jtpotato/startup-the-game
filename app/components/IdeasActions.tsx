import React from "react";

interface IdeasActionsProps {
  onClear: () => void;
  onDownload: () => void;
}

export default function IdeasActions({
  onClear,
  onDownload,
}: IdeasActionsProps) {
  return (
    <div className="flex justify-end space-x-4 mt-6">
      <button
        onClick={onClear}
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md"
      >
        Clear All Ideas
      </button>
      <button
        onClick={onDownload}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
      >
        Download Ideas Summary
      </button>
    </div>
  );
}
