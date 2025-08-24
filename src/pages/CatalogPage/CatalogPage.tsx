import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./CatalogPage.module.css";
import type {  RootState,  AppDispatch } from "../../redux/store";
import CamperCard from "../../components/CamperCard/CamperCard";
import FilterForm from "../../components/FilterForm/FilterForm";
import Loader from "../../components/Loader/Loader";
import { fetchCampers, resetCampers } from "../../redux/campersSlice";
import Button from "../../components/ui-kit/Button/Button";

const CatalogPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, total, loading, error } = useSelector(
    (state: RootState) => state.campers
  );
  const filters = useSelector((state: RootState) => state.filters);
  const [page, setPage] = useState(1);
  const limit = 4;

  useEffect(() => {
    dispatch(resetCampers());
    dispatch(fetchCampers({ page: 1, limit, filters }));
  }, [dispatch, filters]);

  const loadMore = () => {
    setPage((prev) => prev + 1);
    dispatch(fetchCampers({ page: page + 1, limit, filters }));
  };

  const hasMore = items.length < total;

  return (
    <div className={styles.container}>
      <div className={styles.filterSection}>
        <FilterForm onSubmit={() => {}} />
      </div>
      <div className={styles.content}>
        {loading && <Loader />}
        {error && <p className={styles.error}>{error}</p>}
        {Array.isArray(items) && items.length > 0 ? (
          <div className={styles.grid}>
            {items.map((camper) => (
              <CamperCard key={camper.id} camper={camper} />
            ))}
          </div>
        ) : (
          !loading && <p>No campers found</p>
        )}
        {hasMore && !loading && (
          <div className={styles.buttonBlock}>
            <Button variant="outlined" onClick={loadMore}>
              Load more
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogPage;
