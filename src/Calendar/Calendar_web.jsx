import React, { useState } from "react";
import DatePicker from "react-datepicker";
import { useNavigate } from "react-router-dom";

export default function App() {
  const [startDate, setStartDate] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const busyDays = [
    new Date (2025, 10, 2),
    new Date (2025, 10, 3),
    new Date (2025, 10, 4),
    // new Date (2025, 8, 5),
    new Date (2025, 10, 6),
    new Date (2025, 10, 7),
    new Date (2025, 10, 8),
    new Date (2025, 10, 9),
    // new Date (2025, 8, 10),
    new Date (2025, 10, 11),
    new Date (2025, 10, 12),
    new Date (2025, 10, 13),
    new Date (2025, 10, 14),
    new Date (2025, 10, 16),
    new Date (2025, 10, 17),
    new Date (2025, 10, 19),
    new Date (2025, 10, 20),
    new Date (2025, 10, 22),
    new Date (2025, 10, 23),
    new Date (2025, 10, 24),
    new Date (2025, 10, 25),
    new Date (2025, 10, 26),
    new Date (2025, 10, 28),
    new Date (2025, 10, 29),
  ];

  const allowedDates = [
    new Date (2025, 10, 1),
    new Date(2025, 10, 5),
    new Date(2025, 10, 10),
    new Date(2025, 10, 15),
    new Date(2025, 10, 18),
    new Date(2025, 10, 21),
    new Date(2025, 10, 27),
    new Date (2025, 10, 30),
  ];

  const isAllowedDate = (date) =>
    allowedDates.some((d) => d.toDateString() === date.toDateString());
  
  const handleChange = (date) => {
    setStartDate(date);
    if (isAllowedDate(date)) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')

      const dateStr = `${year}-${month}-${day}`;
      navigate(`/tours/${dateStr}`)
    }
  };

  return (
    <div className="calendar">
      
      <DatePicker
        selected={startDate}
        onChange={handleChange}
        popperModifiers={[
          {
            name: "preventOverflow",
            options: {
            boundary: "viewport",
            },
          },
        ]}
        dayClassName={(date) =>
        busyDays.some((busy) => busy.toDateString() === date.toDateString())
            ? "busy-day"
            : undefined
        }
        renderCustomHeader={({ date, decreaseMonth, increaseMonth }) => (
          <div className="custom-header">
            <button className="button cursor-pointer" onClick={decreaseMonth}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="25" height="25" fill="#dd9428"><path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z"></path></svg></button>
            <span className="big_text_calendar w-50">
              {date.toLocaleString("en", { month: "long" })} {date.getFullYear()}
            </span>
            <button className="button cursor-pointer" onClick={increaseMonth}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="25" height="25" fill="#dd9428"><path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z"></path></svg></button>
          </div>
        )}
        placeholderText="Date"
        inline
      />
    </div>
  );
}