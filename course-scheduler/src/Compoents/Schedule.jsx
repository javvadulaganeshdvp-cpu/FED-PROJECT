import React from "react";

function Schedule({ selectedCourses }) {
    return (
        <div>
            <h2>Your Schedule</h2>
            {selectedCourses.length === 0 ? (
                <p>No courses selected yet.</p>
            ) : (
                <ul>
                    {selectedCourses.map(course => (
                        <li key={course.id}>
                            {course.name} - {course.day} ({course.time})
                        </li>
                    ))}Console.log("Console.log("");");
                </ul>
            )}
        </div>
    );
}

export default Schedule;
