import React, { useState, useEffect } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import "./App.css";

const fallbackCSS = `
  body {
    font-family: Arial, sans-serif;
    background-color: #f7f9fc;
    margin: 0;
    padding: 0;
  }
  .container {
    max-width: 700px;
    margin: 20px auto;
    padding: 20px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
  }
  button {
    background: #4caf50;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 8px;
    cursor: pointer;
    margin: 5px;
  }
  button:hover {
    background: #45a049;
  }
  .dark {
    background-color: #121212;
    color: #fff;
  }
  .progress {
    height: 20px;
    background: #eee;
    border-radius: 10px;
    margin: 10px 0;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: #4caf50;
    transition: width 0.3s ease;
  }
`;

function App() {
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [workout, setWorkout] = useState("");
  const [logs, setLogs] = useState([]);
  const [goalSteps, setGoalSteps] = useState(5000);
  const [goalCalories, setGoalCalories] = useState(500);
  const [darkMode, setDarkMode] = useState(false);


  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem("fitnessLogs")) || [];
    setLogs(savedLogs);
  }, []);

  useEffect(() => {
    localStorage.setItem("fitnessLogs", JSON.stringify(logs));
  }, [logs]);

  const addLog = () => {
    if (steps && calories && workout) {
      const newLog = {
        date: new Date().toLocaleDateString(),
        steps: parseInt(steps),
        calories: parseInt(calories),
        workout,
      };
      setLogs([...logs, newLog]);
      setSteps("");
      setCalories("");
      setWorkout("");
    } else {
      window.alert("Please enter all details!");
    }
  };

  const today = new Date().toLocaleDateString();
  const todayLogs = logs.filter((log) => log.date === today);
  const todaySteps = todayLogs.reduce((sum, log) => sum + log.steps, 0);
  const todayCalories = todayLogs.reduce((sum, log) => sum + log.calories, 0);

  return (
    <div className={darkMode ? "dark" : ""}>
      <style>{fallbackCSS}</style>
      <div className="container">
        <h1>🏋️ Fitness Tracker</h1>

        {/* Dark Mode Toggle */}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        {/* Profile & Goals */}
        <h2>🎯 Set Your Daily Goals</h2>
        <input
          type="number"
          placeholder="Step Goal"
          value={goalSteps}
          onChange={(e) => setGoalSteps(e.target.value)}
        />
        <input
          type="number"
          placeholder="Calorie Goal"
          value={goalCalories}
          onChange={(e) => setGoalCalories(e.target.value)}
        />

        {/* Add Workout Log */}
        <h2>➕ Add Workout</h2>
        <input
          type="number"
          placeholder="Steps"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
        />
        <input
          type="number"
          placeholder="Calories"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
        />
        <select value={workout} onChange={(e) => setWorkout(e.target.value)}>
          <option value="">Select Workout</option>
          <option value="Cardio">Cardio</option>
          <option value="Strength">Strength</option>
          <option value="Yoga">Yoga</option>
          <option value="Cycling">Cycling</option>
        </select>
        <button onClick={addLog}>Add Log</button>

        {/* Progress Bars */}
        <h2>📊 Today's Progress</h2>
        <p>Steps: {todaySteps} / {goalSteps}</p>
        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: `${(todaySteps / goalSteps) * 100}%` }}
          ></div>
        </div>
        <p>Calories: {todayCalories} / {goalCalories}</p>
        <div className="progress">
          <div
            className="progress-fill"
            style={{ width: `${(todayCalories / goalCalories) * 100}%` }}
          ></div>
        </div>

        {/* History */}
        <h2>📖 Workout History</h2>
        {logs.length === 0 ? (
          <p>No logs yet.</p>
        ) : (
          <ul>
            {logs.map((log, i) => (
              <li key={i}>
                {log.date} - {log.workout} 🏃 {log.steps} steps, 🔥 {log.calories} cal
              </li>
            ))}
          </ul>
        )}

        {/* Chart */}
        <h2>📈 Weekly Calories Burned</h2>
        <LineChart width={600} height={300} data={logs}>
          <Line type="monotone" dataKey="calories" stroke="#4caf50" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </div>
    </div>
  );
}

export default App;
