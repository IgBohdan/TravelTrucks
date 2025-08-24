import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  placeholder: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({  placeholder, value, onChange, label, required = false,...props }) => {
  return (
    <div className={styles.inputGroup}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={styles.input}
        {...props}
      />
    </div>
  );
};

export default Input;