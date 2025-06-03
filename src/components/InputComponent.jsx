import React from "react";

const InputComponent = ({ name, value, setValue, placeholder }) => {
  return (
    <div>
      <input
        name={name}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        placeholder={placeholder}
      />
    </div>
  );
};

export default InputComponent;
