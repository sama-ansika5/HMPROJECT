import { createContext, useState } from "react";

export const HospitalContext = createContext();

export const HospitalProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // Add a new patient
  const addPatient = (patient) => {
    setPatients((prevPatients) => [...prevPatients, patient]);
  };

  // Book a new appointment
  const bookAppointment = (appointment) => {
    setAppointments((prevAppointments) => [
      ...prevAppointments,
      appointment,
    ]);
  };

  return (
    <HospitalContext.Provider
      value={{
        patients,
        appointments,
        addPatient,
        bookAppointment,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
};