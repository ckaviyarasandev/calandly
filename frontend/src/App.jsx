import { Routes, Route } from "react-router-dom";
import SideBar from "./components/Sidebar";
import Index from "./pages/index";
import CreateSchedulePage from "./pages/CreateSchedulePage";
import MeetingsPage from "./pages/MeetingsPage";

export default function App() {
  return (
    <div className="w-full h-screen flex">
      <SideBar />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/creates" element={<CreateSchedulePage />} />
        <Route path="/meetings" element={<MeetingsPage />} />
      </Routes>
    </div>
  );
}
