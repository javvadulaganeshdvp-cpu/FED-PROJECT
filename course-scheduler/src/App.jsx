import React, { useState } from "react";
import Navbar from "./components/Navbar";
import CourseList from "./components/CourseList";
import Schedule from "./components/Schedule";
import AdminPanel from "./components/AdminPanel";
import initialCourses from "./Data/courses";

function App() {
  const [courses, setCourses] = useState(initialCourses);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [view, setView] = useState("student");

  const handleSelectCourse = (course) => {
    const already = selectedCourses.find(c => c.id === course.id);
    if (already) {
      setSelectedCourses(selectedCourses.filter(c => c.id !== course.id));
    } else {
      const conflict = selectedCourses.find(
        c => c.day === course.day && c.time === course.time
      );
      if (conflict) {
        alert(`Conflict with ${conflict.name}`);
        return;
      }
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar onSwitchView={setView} view={view} />
      {view === "student" ? (
        <>
          <CourseList
            courses={courses}
            onSelectCourse={handleSelectCourse}
            selectedCourses={selectedCourses}
          />
          <Schedule selectedCourses={selectedCourses} />
        </>
      ) : (
        <AdminPanel courses={courses} setCourses={setCourses} />
      )}
    </div>
  );
}

export default App;
