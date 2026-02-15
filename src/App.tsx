import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";

import { useStudents } from "./hooks/useStudents";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/StudentAdd";

function App() {
  const { students, setStudents } = useStudents();

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route index element={<StudentList students={students} />} />
        <Route index element={<StudentList students={students} />} />
        <Route path="/add" element={<AddStudent addStudent={addStudent} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
