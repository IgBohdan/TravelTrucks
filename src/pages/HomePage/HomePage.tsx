import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";
import Button from "../../components/ui-kit/Button/Button";

const HomePage: React.FC = () => {
  return (
    <div className={styles.banner}>
      <h1>Campers of your dreams</h1>
      <p>You can find everything you want in our catalog</p>
      <Link to="/catalog">
        <Button className={styles.button}>View Now</Button>
      </Link>
    </div>
  );
};

export default HomePage;
