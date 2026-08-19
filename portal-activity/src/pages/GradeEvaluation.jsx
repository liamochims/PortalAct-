import { useState } from "react";

const GradeEvaluation = () => {
  const [studentName, setStudentName] = useState("");
  const [score, setScore] = useState("");
  const [result, setResult] = useState(null);

  const evaluateGrade = () => {
    if (studentName === "" || score === "") {
      setResult({
        name: studentName || "Unknown",
        score: score || "N/A",
        remarks: "Please complete all fields."
      });
      return;
    }

    const numericScore = Number(score);

    if (numericScore < 0 || numericScore > 100) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: "Invalid score"
      });
    } else if (numericScore >= 90) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: "Excellent"
      });
    } else if (numericScore >= 85) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: "Very Good"
      });
    } else if (numericScore >= 80) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: "Good "
      });
    } else if (numericScore >= 75) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: "Passed "
      });
    } else {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: "Failed "
      });
    }
  };

  const clearForm = () => {
    setStudentName("");
    setScore("");
    setResult(null);
  };

  return (
    <div className="activity-page">
      <h1>Student Grade Evaluation</h1>
      <p className="subtitle">Activity 2</p>

      <div className="card">
        <label>Student Name</label>
        <input
          type="text"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Enter student name"
        />

        <label>Score (0-100)</label>
        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Enter score"
          min="0"
          max="100"
        />

        <div className="button-group">
          <button className="btn-primary" onClick={evaluateGrade}>
            Evaluate
          </button>
          <button className="btn-secondary" onClick={clearForm}>
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="card result-card">
          <h3>Result</h3>
          <p><strong>Student Name:</strong> {result.name}</p>
          <p><strong>Score:</strong> {result.score}</p>
          <p className="result-message" style={{ 
            color: result.remarks.includes('Failed') ? '#dc2626' : 
                   result.remarks.includes('Invalid') ? '#dc2626' :
                   result.remarks.includes('Please') ? '#d97706' : '#059669'
          }}>
            <strong>Remarks:</strong> {result.remarks}
          </p>
        </div>
      )}
    </div>
  );
};

export default GradeEvaluation;