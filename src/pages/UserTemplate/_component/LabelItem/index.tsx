import React from "react";

interface LabelItemProps {
  label?: React.ReactNode;
  value?: React.ReactNode;
  flexDicuration?: string;
  classNameValue?: string;
  classNameLabel?: string;
}

const LabelItem: React.FC<LabelItemProps> = (props) => {
  const { label, value, flexDicuration, classNameValue, classNameLabel } =
    props;
  return (
    <div className="flex gap-2 items-center">
      <div className={classNameLabel}>{label}</div>
      <div className={classNameValue}>{value}</div>
    </div>
  ); 
};

export default LabelItem;
