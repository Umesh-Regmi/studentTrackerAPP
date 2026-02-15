import { useState } from "react";
import { useStudents } from "../hooks/useStudents";
import type { StudentItem } from "../hooks/useStudents";

const AddStudent = () => {
  const { students, setStudents } = useStudents();

  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(0);
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newStudent: StudentItem = {
      id: Date.now().toString(),
      name,
      age,
      phone,
    };

    setStudents([...students, newStudent]);

    // Reset form
    setName("");
    setAge(0);
    setPhone("");
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Age:</label>
          <input
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            required
          />
        </div>

        <div>
          <label>Phone:</label>
          <input
            type="tel"
            placeholder="Enter your phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddStudent;
