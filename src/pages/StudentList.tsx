import type { Student } from "../types/Student";

interface Props {
  students: Student[];
}

const StudentList = ({ students }: Props) => {
  return (
    <div>
      <h2>Student List Page</h2>

      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              {student.name} - {student.age} years old
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentList;
