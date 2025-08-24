import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import styles from "./CamperPage.module.css";
import CamperDetails from "../../components/CamperDetails/CamperDetails";
import Loader from "../../components/Loader/Loader";
import { fetchCamperById } from "../../redux/campersSlice";
import type { AppDispatch, RootState } from "../../redux/store";

const CamperPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { currentCamper, loading, error } = useSelector(
    (state: RootState) => state.campers
  );

  useEffect(() => {
    if (id) dispatch(fetchCamperById(id));
  }, [id, dispatch]);

  if (loading) return <Loader />;
  if (error || !currentCamper)
    return <p className={styles.error}>Camper not found</p>;

  return (
    <div className={styles.main}>
      <div className={styles.content}>
        <h1 className={styles.title}>{currentCamper.name}</h1>
        <div className={styles.info}>
          <span className={styles.rating}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_12144_344)">
                <path
                  d="M9.7998 4.69727C9.95896 4.99878 10.249 5.20939 10.585 5.26758L14.3848 5.92383L11.6973 8.69141C11.4597 8.93598 11.3489 9.27679 11.3975 9.61426L11.9463 13.4316L8.48535 11.7305L8.36816 11.6807C8.13008 11.5961 7.86992 11.5961 7.63184 11.6807L7.51465 11.7305L4.05273 13.4316L4.60254 9.61426C4.65107 9.27679 4.54025 8.93598 4.30273 8.69141L1.61426 5.92383L5.41504 5.26758C5.75098 5.20939 6.04104 4.99878 6.2002 4.69727L8 1.28613L9.7998 4.69727Z"
                  fill="#FFC531"
                  stroke="#FFC531"
                  strokeWidth="1.2"
                />
              </g>
              <defs>
                <clipPath id="clip0_12144_344">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
            {currentCamper.rating} ({currentCamper.reviews.length} Reviews)
          </span>
          <span className={styles.location}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_12105_652)">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M15.817 0.112823C15.8743 0.159759 15.9204 0.218822 15.952 0.285748C15.9837 0.352674 16 0.425792 16 0.499823V14.4998C15.9999 14.6154 15.9598 14.7273 15.8866 14.8167C15.8133 14.906 15.7113 14.9672 15.598 14.9898L10.598 15.9898C10.5333 16.0028 10.4667 16.0028 10.402 15.9898L5.5 15.0098L0.598 15.9898C0.525489 16.0043 0.450665 16.0025 0.378921 15.9846C0.307176 15.9667 0.240296 15.9331 0.183099 15.8863C0.125903 15.8394 0.0798134 15.7804 0.0481518 15.7136C0.0164902 15.6468 4.46527e-05 15.5738 0 15.4998L0 1.49982C6.9782e-05 1.38428 0.0401561 1.27232 0.113443 1.18299C0.186731 1.09366 0.288695 1.03247 0.402 1.00982L5.402 0.00982311C5.46669 -0.00310763 5.53331 -0.00310763 5.598 0.00982311L10.5 0.989823L15.402 0.00982311C15.4745 -0.00476108 15.5493 -0.00308756 15.6211 0.0147231C15.6928 0.0325338 15.7597 0.0660382 15.817 0.112823ZM10 1.90982L6 1.10982V14.0898L10 14.8898V1.90982ZM11 14.8898L15 14.0898V1.10982L11 1.90982V14.8898ZM5 14.0898V1.10982L1 1.90982V14.8898L5 14.0898Z"
                  fill="#101828"
                />
              </g>
              <defs>
                <clipPath id="clip0_12105_652">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
            {currentCamper.location}
          </span>
        </div>
        <span className={styles.price}>€{currentCamper.price.toFixed(2)}</span>
        <CamperDetails camper={currentCamper} />
      </div>
    </div>
  );
};

export default CamperPage;
