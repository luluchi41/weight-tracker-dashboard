import { useState } from "react";

function WeightForm({ onAddRecord }) {
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [hasVisit, setHasVisit] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const newRecord = {
      date,
      weight: Number(weight),
      bodyFat: Number(bodyFat),
      hasVisit
    };

    onAddRecord(newRecord);

    setDate("");
    setWeight("");
    setBodyFat("");
    setHasVisit(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>新增紀錄</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="number"
        placeholder="體重"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="體脂"
        value={bodyFat}
        onChange={(e) => setBodyFat(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={hasVisit}
          onChange={(e) => setHasVisit(e.target.checked)}
        />
        回診
      </label>

      <button type="submit">儲存</button>
    </form>
  );
}

export default WeightForm;