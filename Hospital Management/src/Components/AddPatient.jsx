import { useContext, useRef, useState } from "react";
import { HospitalContext } from "./HospitalContext";

export default function AddPatient() {
  const { addPatient } = useContext(HospitalContext);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const diseaseRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();

    const disease = diseaseRef.current?.value?.trim() || "";

    if (!name.trim() || !age.trim() || !disease) {
      setError("Please fill all fields");
      return;
    }

    addPatient({
      name: name.trim(),
      age: age.trim(),
      disease,
    });

    setName("");
    setAge("");
    diseaseRef.current.value = "";
    setError("");
  };

  return (
    <div className="card">
      <h2>Add Patient</h2>

      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Disease"
          ref={diseaseRef}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Add Patient
        </button>
      </form>
    </div>
  );
}