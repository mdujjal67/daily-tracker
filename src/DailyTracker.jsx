import { useState, useEffect } from "react";
import "./DailyTracker.css";

const DailyTracker = () => {
    // 1. Initial daily tasks array (Array of Objects)
    const initialTasks = [
        { id: 1, name: "DSA / Problem Solving (30-60 min)", completed: false },
        { id: 2, name: "Frontend Development Practice", completed: false },
        { id: 3, name: "Backend / Database Learning", completed: false },
        { id: 4, name: "Project Development (Mood Index / Personal Project)", completed: false },
        { id: 5, name: "Code Review & Refactoring", completed: false },
        { id: 6, name: "Learn New Tech / Read Documentation", completed: false },
        { id: 7, name: "GitHub Commit / Portfolio Update", completed: false },
    ];

    // 2. Load initial state from Local Storage if it exists, otherwise use default list
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("dailyTasks");
        return savedTasks ? JSON.parse(savedTasks) : initialTasks;
    });

    // 3. Automatically save to Local Storage whenever a task state changes
    useEffect(() => {
        localStorage.setItem("dailyTasks", JSON.stringify(tasks));
    }, [tasks]);

    // 4. Handle toggling the checkmark (mapping through array to update a specific object)
    const handleToggleTask = (id) => {
        const updatedTasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        setTasks(updatedTasks);
    };

    // 5. Reset all tasks back to uncompleted for a new day
    const handleResetDay = () => {
        const resetTasks = tasks.map(task => ({ ...task, completed: false }));
        setTasks(resetTasks);
    };

    // 6. Calculate progress bar percentage
    const completedCount = tasks.filter(task => task.completed).length;
    const progressPercentage = Math.round((completedCount / tasks.length) * 100);

    return (
        <div className="tracker-container">
            <h2>📅 My Daily Routine</h2>

            {/* Progress Section */}
            <div className="progress-section">
                <p>Today's Progress: {progressPercentage}%</p>
                <div className="progress-bar-bg">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
            </div>

            {/* Tasks List */}
            <ul className="task-list">
                {tasks.map(task => (
                    <li
                        key={task.id}
                        className={`task-item ${task.completed ? "completed" : ""}`}
                    >
                        <label>
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => handleToggleTask(task.id)}
                            />
                            <span className="task-name">{task.name}</span>
                        </label>
                    </li>
                ))}
            </ul>

            {/* Reset Button */}
            <button className="reset-btn" onClick={handleResetDay}>
                Reset for Tomorrow
            </button>
        </div>
    );
};

export default DailyTracker;