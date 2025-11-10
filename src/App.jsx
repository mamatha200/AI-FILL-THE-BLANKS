import React, { useState, useEffect } from 'react';
import './App.css';
import Gemini from './api/Gemini';

function App() {
  const [inputText, setInputText] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [debouncedText, setDebouncedText] = useState('');

  // ✅ Debounce logic (800ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedText(inputText);
    }, 800);

    return () => clearTimeout(handler);
  }, [inputText]);

  // ✅ Call Gemini API when user stops typing
  useEffect(() => {
    const fetchSuggestion = async () => {
      if (!debouncedText.trim()) {
        setSuggestion('');
        return;
      }

      try {
        const gemini = new Gemini();
        const aiText = await gemini.generateContent({ message: debouncedText });
        setSuggestion(aiText);
      } catch (error) {
        console.error('Error fetching suggestion:', error);
      }
    };

    fetchSuggestion();
  }, [debouncedText]);

  const handleChange = (e) => {
    setInputText(e.target.value);
    setSuggestion(''); // Clear suggestion when typing resumes
  };

  // ✅ Insert suggestion into textarea when clicked
  const handleSuggestionClick = () => {
    setInputText((prev) => prev + ' ' + suggestion);
    setSuggestion(''); // Clear after inserting
  };

  return (
    <div className="container">
      <h1>AI Fill The Blanks</h1>
      <textarea
        value={inputText}
        onChange={handleChange}
        placeholder="Start typing..."
        rows={4}
      />
      {suggestion && (
        <p className="suggestion" onClick={handleSuggestionClick}>
          AI Suggestion: <span className="clickable">{suggestion}</span>
        </p>
      )}
    </div>
  );
}

export default App;