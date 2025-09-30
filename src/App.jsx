import React, { useState, useEffect } from "react";
import CVForm from "./components/CVForm";
import CVPreview from "./components/CVPreview";
import AvatarUpload from "./components/AvatarUpload";
import "./App.css";

function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("cv-data");
    return saved
      ? JSON.parse(saved)
      : {
        personal: { name: "", title: "", email: "", phone: "", address: "" },
        objective: "",
        skills: [],
        education: [],
        experience: [],
        activities: [],
        certificates: [],
        avatar: null
      };
  });

  useEffect(() => {
    localStorage.setItem("cv-data", JSON.stringify(data));
  }, [data]);

  return (
    <div className="app">
      <div className="left">
        <AvatarUpload data={data} setData={setData} />
        <CVForm data={data} setData={setData} />
      </div>
      <div className="right">
        <CVPreview data={data} />
      </div>
    </div>
  );
}

export default App;
