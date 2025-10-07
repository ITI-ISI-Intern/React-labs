import CounterCard from "../components/CounterCard";
import TimerCard from "../components/TimerCard";
import NotesCard from "../components/NotesCard";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="card-grid">
        <CounterCard />
        <TimerCard />
        <NotesCard />
      </div>
    </div>
  );
};

export default Dashboard;
