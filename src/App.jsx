import { Calendar } from "@/components/ui/calendar";
import React from "react";
import Event from "./components/dashboard/eventDashboard";
import ResponsiveDashboard from "./components/dashboard/member";

const App = () => {
  //  const [date, setDate] = React.useState(new Date());
  return (
    //  <Calendar
    //    mode="single"
    //    selected={date}
    //    onSelect={setDate}
    //    className="rounded-md border shadow-sm"
    //    captionLayout="dropdown"
    //  />

    // <Event />
    <ResponsiveDashboard />
  );
};

export default App;
