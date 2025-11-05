import React, { useState } from "react";

function AdminPanel({ courses, setCourses }) {
    const [newCourse, setNewCourse] = useState({ name: "", day: "", time: "" });

    const addCourse = () => {
        if (!newCourse.name || !newCourse.day || !newCourse.time) {
            alert("All fields are required!");
            return;
        }
        const updated = [...courses, { id: courses.length + 1, ...newCourse }];
        setCourses(updated);
        setNewCourse({ name: "", day: "", time: "" });
    };

    return (
        <div>
            <h2>Admin Panel</h2>
            <input
                placeholder="Course name"
                value={newCourse.name}
                onChange={e => setNewCourse({ ...newCourse, name: e.target.value })}
            />
            <input
                placeholder="Day"
                value={newCourse.day}
                onChange={e => setNewCourse({ ...newCourse, day: e.target.value })}
            />
            <input
                placeholder="Time"
                value={newCourse.time}
                onChange={e => setNewCourse({ ...newCourse, time: e.target.value })}
            />
            <button onClick={addCourse}>Add Course</button>

            <ul>
                {courses.map(c => (
                    <li key={c.id}>{c.name} - {c.day} ({c.time})</li>
                ))}
            </ul>
        </div>
    );
}

export default AdminPanel;
