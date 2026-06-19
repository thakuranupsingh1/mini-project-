import { useState, useEffect } from "react";
import { format } from "date-fns";

import MoodSelector from "../components/MoodSelector";
import MoodHeatmap from "../components/MoodHeatmap";
import WeeklyChart from "../components/WeeklyChart";
import MoodPieChart from "../components/MoodPieChart";
import MoodStats from "../components/MoodStats";
import NotesEditor from "../components/NotesEditor";
import ThemeToggle from "../components/ThemeToggle";
import ExportButtons from "../components/ExportButtons";

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [entries, setEntries] = useState({});

  const [dark, setDark] = useState(true);

  useEffect(() => {
    let saved = localStorage.getItem("entries");

    if (saved) {
      setEntries(JSON.parse(saved));
    }

    let theme = localStorage.getItem("theme");

    if (theme) {
      setDark(theme === "dark");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "entries",
      JSON.stringify(entries)
    );

    localStorage.setItem(
      "theme",
      dark ? "dark" : "light"
    );
  }, [entries, dark]);

  const bg = dark
    ? "bg-slate-900"
    : "bg-slate-100";

  const text = dark
    ? "text-white"
    : "text-black";

return (

<div className={`min-h-screen ${bg} p-5`}>

<div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">

<div>

<h1 className={`text-2xl md:text-4xl font-bold ${text}`}>

Mood Journal Analytics

</h1>

<p className="text-slate-400">

Track your emotions and habits

</p>

</div>


<div className="flex gap-3">

<ExportButtons

entries={entries}

/>


<ThemeToggle

dark={dark}

setDark={setDark}

/>


</div>


</div>



<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">


<MoodSelector

entries={entries}

setEntries={setEntries}

selectedDate={selectedDate}

/>



<MoodHeatmap

entries={entries}

selectedDate={selectedDate}

setSelectedDate={setSelectedDate}

/>



<WeeklyChart

entries={entries}

/>



<MoodStats

entries={entries}

/>



<MoodPieChart

entries={entries}

/>



<NotesEditor

entries={entries}

setEntries={setEntries}

selectedDate={selectedDate}

/>



</div>



</div>

)
}