import { useState, useRef } from "react";
import { toast } from "react-toastify";
import styles from "./CamperDetails.module.css";
import Input from "../ui-kit/Input/Input";
import Button from "../ui-kit/Button/Button";
import type { Camper } from "../../types/camper";
import Calendar from "../ui-kit/Calendar/Calendar";
import type { BookingFormData } from "../../types/booking";
import { useForm } from "react-hook-form";
import { getIcon } from "./icons";

interface CamperDetailsProps {
  camper: Camper;
}

const CamperDetails: React.FC<CamperDetailsProps> = ({ camper }) => {
  const { register, handleSubmit, setValue } = useForm<BookingFormData>({
    defaultValues: {
      name: "",
      email: "",
      date: "",
      comment: "",
    },
  });
  const [activeTab, setActiveTab] = useState<"features" | "reviews">(
    "features"
  );
  const dateInputRef = useRef<HTMLInputElement>(null);

  const onSubmit = (data: BookingFormData) => {
    console.log("Form Data Submitted:", data);

    toast.success(
      <div>
        <h3>Booking Successful!</h3>
        <h3>Your booking details have been submitted.</h3>
      </div>,
      {
        position: "top-center",
        autoClose: 5000,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          width: "300px",
          fontSize: ".8em",
          fontWeight: "400",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        },
      }
    );

    setValue("name", "");
    setValue("email", "");
    setValue("date", "");
    setValue("comment", "");
  };



  const handleDateSelect = (date: string) => {
    setValue("date", date, { shouldValidate: true });
  };

  const getTriggerPosition = () => {
    if (dateInputRef.current) {
      const rect = dateInputRef.current.getBoundingClientRect();
      return {
        left: rect.left,
        top: rect.bottom + window.scrollY + 10, // Position below the input
      };
    }
    return { left: 0, top: 0 };
  };

  const featureKeys = ["transmission", "engine", "AC", "kitchen", "radio"];
  const detailKeys = [
    "form",
    "length",
    "width",
    "height",
    "tank",
    "consumption",
  ];

  return (
    <div className={styles.detailsContainer}>
      <div className={styles.gallery}>
        {camper.gallery.map((img, index) => (
          <img
            key={index}
            src={img.original}
            alt={`${camper.name} gallery ${index}`}
            className={styles.image}
          />
        ))}
      </div>
      <p className={styles.description}>{camper.description}</p>
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${
            activeTab === "features" ? styles.active : ""
          }`}
          onClick={() => setActiveTab("features")}
        >
          Features
        </button>
        <button
          className={`${styles.tab} ${
            activeTab === "reviews" ? styles.active : ""
          }`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>
      </div>
      <div className={styles.contentWrapper}>
        <div className={styles.tabContent}>
          {activeTab === "features" && (
            <div className={styles.features}>
              <ul className={styles.featureList}>
                {featureKeys.map(
                  (key) =>
                    camper[key as keyof Camper] && (
                      <li key={key} className={styles.featureItem}>
                        <span className={styles.icon}>{getIcon(key)}</span>
                        {key === "transmission" || key === "engine"
                          ? null
                          : key.charAt(0).toUpperCase() + key.slice(1)}

                        {typeof camper[key as keyof Camper] !== "boolean" &&
                          (() => {
                            const value = camper[key as keyof Camper];
                            if (typeof value === "string") {
                              return (
                                value.charAt(0).toUpperCase() + value.slice(1)
                              );
                            }
                            if (typeof value === "number") {
                              return value;
                            }
                            return "";
                          })()}
                      </li>
                    )
                )}
              </ul>
              <h3>Vehicle details</h3>
              <ul className={styles.detailList}>
                {detailKeys.map((key) => {
                  const value = camper[key as keyof Camper];
                  return value !== undefined &&
                    value !== null &&
                    typeof value !== "object" ? (
                    <li key={key}>
                      <span>{key}</span>
                      <span style={{ marginLeft: "auto" }}>
                        {String(value)}
                      </span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          )}
          {activeTab === "reviews" && (
            <div className={styles.reviews}>
              <h3>Reviews</h3>
              {camper.reviews.map((review, index) => (
                <div key={index} className={styles.review}>
                  <div className={styles.userBlock}>
                    <div className={styles.userAvatar}>
                      {review.reviewer_name.slice(0, 1)}
                    </div>
                    <div>
                      <p>{review.reviewer_name}</p>
                      <div>
                        {Array(review.reviewer_rating)
                          .fill(null)
                          .map((_, i) => (
                            <svg
                              key={i}
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <g clipPath="url(#clip0_12187_921)">
                                <path
                                  d="M7.55778 0.838169C7.74538 0.482595 8.25462 0.482596 8.44222 0.838169L10.3305 4.41705C10.4028 4.55417 10.5347 4.64997 10.6874 4.67641L14.6747 5.36629C15.0708 5.43484 15.2282 5.91915 14.948 6.20745L12.1277 9.10921C12.0197 9.22039 11.9693 9.3754 11.9914 9.52886L12.5674 13.5341C12.6246 13.932 12.2126 14.2314 11.8519 14.054L8.22062 12.2685C8.0815 12.2001 7.9185 12.2001 7.77938 12.2685L4.14815 14.054C3.78737 14.2314 3.37539 13.932 3.43262 13.5341L4.00861 9.52886C4.03068 9.3754 3.98031 9.22039 3.87226 9.10921L1.05204 6.20745C0.771841 5.91915 0.929206 5.43484 1.32535 5.36629L5.31256 4.67641C5.46533 4.64997 5.59719 4.55417 5.66954 4.41705L7.55778 0.838169Z"
                                  fill="#FFC531"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_12187_921">
                                  <rect width="16" height="16" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                          ))}
                      </div>
                    </div>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <h3>Book your campervan now</h3>
          <p>Stay connected! We are always ready to help you.</p>
          <Input
            placeholder="Name*"
            {...register("name", { required: true })}
          />
          <Input
            placeholder="Email*"
            type="email"
            {...register("email", { required: true })}
          />

            <Calendar
              onSelectDate={handleDateSelect}
              triggerPosition={getTriggerPosition()}
            />
    
          <Input placeholder="Comment" {...register("comment")} />
          <Button variant="filled" type="submit">
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CamperDetails;
