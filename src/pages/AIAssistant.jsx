function AIAssistant() {
  return (
    <div className="dashboard">

      <h1>🤖 AI Financial Assistant</h1>

      <div className="ai-card">

        <h2>✨ Smart Money Advice</h2>

        <p>
          Based on your spending pattern, AI suggests:
        </p>

        <ul>
          <li>🍔 Try reducing unnecessary food expenses.</li>
          <li>💰 Save at least 20% of your income.</li>
          <li>📊 Track your expenses daily for better control.</li>
          <li>🎯 Set monthly saving goals.</li>
        </ul>

      </div>


      <div className="ai-card">

        <h2>💡 Ask AI</h2>

        <input
          className="ai-input"
          placeholder="Ask about your expenses..."
        />

        <button className="add-btn">
          Get Suggestion
        </button>

      </div>


    </div>
  );
}

export default AIAssistant;