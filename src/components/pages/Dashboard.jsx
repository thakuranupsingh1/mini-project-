import MoodSelector from "./MoodSelector";
import MoodChart from "./MoodChart";
import MoodStats from "./MoodStats";
import CalendarHeatmap from "./CalendarHeatmap";
import Notes from "./Notes";

export default function Dashboard() {
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6">
        Mood Journal Analytics
      </h1>

      <div className="grid lg:grid-cols-2 gap-5">
        <MoodSelector />
        <CalendarHeatmap />
        <MoodChart />
        <MoodStats />
      </div>

      <Notes />
    </div>
  );
}
