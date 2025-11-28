import { useState } from "react";

const useForm = (initialValues, onSubmit) => {
  const [values, setValues] = useState(initialValues);

  // Handle input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`Input Changed: ${name} → ${value}`);
    setValues({ ...values, [name]: value });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", values);
    onSubmit(values);
  };

  return { values, handleChange, handleSubmit };
};

export default useForm;
