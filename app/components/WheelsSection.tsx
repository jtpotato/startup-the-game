import React from "react";
import Wheel from "./Wheel";

interface WheelsSectionProps {
  productTypes: string[];
  targetAudiences: string[];
  onSpinProductType: (item: string) => void;
  onSpinTargetAudience: (item: string) => void;
}

export default function WheelsSection({
  productTypes,
  targetAudiences,
  onSpinProductType,
  onSpinTargetAudience,
}: WheelsSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-10">
      <Wheel
        label="Product Type"
        initialItems={productTypes}
        onSpin={onSpinProductType}
      />
      <Wheel
        label="Target Audience"
        initialItems={targetAudiences}
        onSpin={onSpinTargetAudience}
      />
    </div>
  );
}
