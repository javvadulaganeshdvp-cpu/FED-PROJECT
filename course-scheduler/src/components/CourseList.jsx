import React from "react";

function CourseList({ courses, onSelectCourse, selectedCourses }) {
    return (
        <div>
            <h2>Available Courses</h2>
            <ul>
                {courses.map(course => (
                    <li key={course.id}>
                        {course.name} ({course.day} {course.time})
                        <button
                            onClick={() => onSelectCourse(course)}
                            style={{ marginLeft: "10px" }}
                        >
                            {selectedCourses.find(c => c.id === course.id)
                                ? "Remove"
                                : "Add"}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CourseList;
