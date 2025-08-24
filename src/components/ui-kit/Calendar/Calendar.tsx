import { useState, useRef, useEffect } from "react";
import styles from "./Calendar.module.css";

interface CalendarProps {
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  name?: string;
  onSelectDate?: (date: string) => void;
  triggerPosition?: { left: number; top: number };
}

const Calendar: React.FC<CalendarProps> = ({
  onChange,
  onBlur,
  name,
  onSelectDate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const calendarRef = useRef<HTMLDivElement>(null);

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysArray = [];

    for (let i = 0; i < firstDayIndex; i++) {
      daysArray.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      daysArray.push(i);
    }

    while (daysArray.length < 42) {
      daysArray.push(null);
    }

    return daysArray;
  };

  const handleDayClick = (day: number | null) => {
    if (day && (onChange || onSelectDate)) {
      const newDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        day
      );
      const formattedDate = newDate.toISOString().split("T")[0];

      // Trigger onChange for react-hook-form
      if (onChange && name) {
        const syntheticEvent = {
          target: { name, value: formattedDate },
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      }

      // Trigger onSelectDate for additional handling
      if (onSelectDate) {
        onSelectDate(formattedDate);
      }

      setIsOpen(false);
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  // Close calendar on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        if (onBlur && name) {
          const syntheticEvent = { target: { name } } as React.FocusEvent<HTMLInputElement>;
          onBlur(syntheticEvent);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onBlur, name]);

  // Close calendar on Escape key press
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        if (onBlur && name) {
          const syntheticEvent = { target: { name } } as React.FocusEvent<HTMLInputElement>;
          onBlur(syntheticEvent);
        }
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onBlur, name]);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
     "December",
  ];
  const monthYear = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;

  return (
    <div
      className={styles.calendarContainer}
      style={{
        // left: `${triggerPosition.left}px`,
        // top: `${triggerPosition.top}px`,
      }}
      ref={calendarRef}
    >
      <button
        className={styles.triggerButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        Booking date*
      </button>
      {isOpen && (
        <div className={styles.calendarPopup}>
          <div className={styles.arrowContainer}>
            <div className={styles.polygon} />
          </div>
          <div className={styles.calendar}>
            <div className={styles.divider}>
              <div className={styles.top}>
                <div className={styles.month}>
                  <span className={styles.arrow} onClick={handlePrevMonth}>
                    <span className={styles.icon}>
                      <svg
                        width="9"
                        height="16"
                        viewBox="0 0 9 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M8.70711 0.292893C9.09763 0.683417 9.09763 1.31658 8.70711 1.70711L2.41421 8L8.70711 14.2929C9.09763 14.6834 9.09763 15.3166 8.70711 15.7071C8.31658 16.0976 7.68342 16.0976 7.29289 15.7071L0.292894 8.70711C-0.0976311 8.31658 -0.0976311 7.68342 0.292894 7.29289L7.29289 0.292893C7.68342 -0.097631 8.31658 -0.0976311 8.70711 0.292893Z"
                          fill="#475467"
                        />
                      </svg>
                    </span>
                  </span>
                  <span className={styles.monthYear}>{monthYear}</span>
                  <span className={styles.arrow} onClick={handleNextMonth}>
                    <span className={styles.icon}>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M8.29289 19.7071C7.90237 19.3166 7.90237 18.6834 8.29289 18.2929L14.5858 12L8.29289 5.70711C7.90237 5.31658 7.90237 4.68342 8.29289 4.29289C8.68342 3.90237 9.31658 3.90237 9.70711 4.29289L16.7071 11.2929C17.0976 11.6834 17.0976 12.3166 16.7071 12.7071L9.70711 19.7071C9.31658 20.0976 8.68342 20.0976 8.29289 19.7071Z"
                          fill="#475467"
                        />
                      </svg>
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div className={styles.weekdays}>
              {days.map((day, index) => (
                <div key={index} className={styles.weekday}>
                  {day}
                </div>
              ))}
            </div>
            <div className={styles.weeks}>
              {Array.from({ length: 5 }, (_, weekIndex) => (
                <div key={weekIndex} className={styles.week}>
                  {getDaysInMonth()
                    .slice(weekIndex * 7, (weekIndex + 1) * 7)
                    .map((day, index) => (
                      <div
                        key={index}
                        className={`${styles.calendarDay} ${
                          day &&
                          day === new Date().getDate() &&
                          currentDate.getMonth() === new Date().getMonth() &&
                          currentDate.getFullYear() === new Date().getFullYear()
                            ? styles.selected
                            : ""
                        }`}
                        onClick={() => handleDayClick(day)}
                      >
                        <div className={styles.day}>{day || ""}</div>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;