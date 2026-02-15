import { useEffect, useState } from "react";

export interface StudentItem {
  id: string;
  name: string;
  age: number;
  phone: string;
}

export const useStudents = () => {
  const [students, setStudents] = useState<StudentItem[]>([]);

  // Load from localStorage on first render
  useEffect(() => {
    const storedStudents = localStorage.getItem("students");
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    }
  }, []);

  // Save to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  return { students, setStudents };
};
