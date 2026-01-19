import * as React from "react";
import { Stepper, StepperChangeEvent } from "@progress/kendo-react-layout";

export interface StepperProgressProps {
  items: any[];
  value: number;
  onChange: (value: number) => void;
  className?: string;
  autoDisableNextSteps?: boolean; 
}

const StepperProgress = ({
  items,
  value,
  onChange,
  className,
  autoDisableNextSteps = false,
}: StepperProgressProps) => {
  
  const handleChange = (e: StepperChangeEvent) => {
    onChange(e.value);
  };

  const processedItems = React.useMemo(() => {
    return items.map((item, index) => {
      const isStepDisabled = item.disabled !== undefined 
        ? item.disabled 
        : (autoDisableNextSteps ? index > value : false);

      return {
        ...item,
        disabled: isStepDisabled,
      };
    });
  }, [items, value, autoDisableNextSteps]);

  return (
    <div className={className}>
      <Stepper 
        value={value} 
        onChange={handleChange} 
        items={processedItems} 
      />
    </div>
  );
};

export default StepperProgress;