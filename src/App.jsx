import { useState } from "react";
import Form from "./Greeting.jsx";
import CV from "./cv.jsx";
import "./styles.css";

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    study: "",
    studyDate: "",
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });
  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }
  function handleSubmit() {
    setIsSubmitted(true);
  }

  function handleEdit() {
    setIsSubmitted(false);
  }

  return (
    <>
      <Form
        className={isSubmitted ? "hidden" : ""}
        onSubmit={handleSubmit}
        formData={formData}
        onChange={handleChange}
      />

      <CV
        className={isSubmitted ? "cv-appear" : "hidden"}
        onEdit={handleEdit}
        formData={formData}
      />
    </>
  );
}
