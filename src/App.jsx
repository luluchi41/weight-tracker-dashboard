import { useState } from "react";
import WeightForm from "./components/WeightForm";
import WeightChart from "./components/WeightChart";

function App() {
  const [records, setRecords] = useState([]);

  function handleAddRecord(newRecord) {
    setRecords([...records, newRecord]);
  }

  return (
    <div className="container">
      <h1>體重追蹤 Dashboard</h1>

      <WeightForm onAddRecord={handleAddRecord} />
      <WeightChart records={records} />
    </div>
  );
}

export default App;