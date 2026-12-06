import { useState } from "react";
import "./App.css";

function App() {
  const [request, setRequest] = useState("");
  const [analysed, setAnalysed] = useState(false);

  const [confirmed, setConfirmed] = useState<string[]>([]);
  const [unclear, setUnclear] = useState<string[]>([]);
  const [missing, setMissing] = useState<string[]>([]);
  const [brief, setBrief] = useState("");
  const [checklist, setChecklist] = useState<string[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);

  function analyseRequest() {
    if (request.trim() === "") {
      alert("Please enter a client request first.");
      return;
    }

    const text = request.toLowerCase();

    const confirmedItems: string[] = [];
    const unclearItems: string[] = [];
    const missingItems: string[] = [];

    // Detect website
    if (text.includes("website")) {
      confirmedItems.push("Website");
    }

    // Detect vague words
    const vagueWords = [
      "modern",
      "simple",
      "quickly",
      "asap",
      "nice",
      "attractive",
      "professional",
      "user-friendly",
    ];

    vagueWords.forEach((word) => {
      if (text.includes(word)) {
        unclearItems.push(
          `Vague wording: "${word}"`
        );
      }
    });

    // Detect page count
    if (text.includes("page")) {
      confirmedItems.push("Page count or pages mentioned");
    } else {
      missingItems.push("Number of pages");
    }

    // Detect deadline
    if (
      text.includes("deadline") ||
      text.includes("by") ||
      text.includes("days") ||
      text.includes("weeks")
    ) {
      confirmedItems.push("Timeline mentioned");
    } else {
      missingItems.push("Deadline");
    }

    // Detect features
    if (
      text.includes("login") ||
      text.includes("payment") ||
      text.includes("contact form")
    ) {
      confirmedItems.push("Required feature mentioned");
    } else {
      missingItems.push("Required features");
    }

    // Detect content responsibility
    if (
      text.includes("content") ||
      text.includes("images") ||
      text.includes("text")
    ) {
      confirmedItems.push("Content responsibility mentioned");
    } else {
      missingItems.push("Who provides content");
    }

    setConfirmed(confirmedItems);
    setUnclear(unclearItems);
    setMissing(missingItems);
    setAnalysed(true);
    const generatedBrief = `
Project Deliverable:
${confirmedItems.join(", ") || "To be confirmed"}

Visual Style:
To be confirmed

Timeline:
To be confirmed

Required Features:
To be confirmed

Content Responsibility:
To be confirmed
`;

setBrief(generatedBrief);
setChecklist(confirmedItems);


const clientQuestions = [
  ...missingItems.map(
    (item) => `Could you provide more details about ${item}?`
  ),
  ...unclearItems.map(
    (item) => `Could you clarify what you mean by "${item}"?`
  ),
];

setQuestions(clientQuestions);
    
  }
  

  return (
    <div className="app">
      <h1>BriefReady</h1>

      <p>
        Turn vague client requests into clear project briefs.
      </p>

      <div className="input-section">
        <h2>Client Request</h2>

        <textarea
          placeholder="Paste your client's project request here..."
          value={request}
          onChange={(e) => {
            setRequest(e.target.value);
            setAnalysed(false);
          }}
        />

        <button onClick={analyseRequest}>
          Analyse Request
        </button>
      </div>

      {analysed && ( 
        <>  
        <div className="results">
          <h2>Analysis Results</h2>

          <div className="result-card confirmed">
            <h3>Confirmed</h3>

            {confirmed.length > 0 ? (
              confirmed.map((item, index) => (
                <p key={index}>✓ {item}</p>
              )) 
            ) : (
              <p>No confirmed details found.</p>
            )}
          </div>

          <div className="result-card unclear">
            <h3>Unclear</h3>

            {unclear.length > 0 ? (
              unclear.map((item, index) => (
                <p key={index}>⚠ {item}</p>
              ))
            ) : (
              <p>No vague words detected.</p>
            )}
          </div>

          <div className="result-card missing">
            <h3>Missing</h3>

            {missing.length > 0 ? (
              missing.map((item, index) => (
                <p key={index}>! {item}</p>
              ))
            ) : (
              <p>No missing decisions detected.</p>
            )}
          </div>
        </div>
        <div className="results-card">
  <h2>Questions to Ask the Client</h2>

  {questions.length > 0 ? (
    <ul>
      {questions.map((question, index) => (
        <li key={index}>{question}</li>
      ))}
    </ul>
  ) : (
    <p>No questions found. The request seems clear!</p>
  )}
</div>
</>
      )}
      {analysed && (
        <div className="results">
          <h2>Editable Project Brief</h2>
          
          <textarea
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
          />
        <>
         <button
         onClick={async () => {
           try {
            await navigator.clipboard.writeText(brief);
            alert('Brief copied to clipboard!');
           } catch (error) {
             alert('Failed to copy brief to clipboard. Please try again.');
           }
         }}
        >
          Copy Brief
        </button>
        </>

          <h2>Deliverables Checklist</h2>
          
          {checklist.map((item, index) => (
            <label key={index}>
              <input type="checkbox" />
              {item}
            </label>
          ))}
        </div>
      )}
      
    </div>
  );
}

export default App;