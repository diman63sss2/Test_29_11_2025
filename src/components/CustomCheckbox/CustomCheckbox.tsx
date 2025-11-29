import TickIcon from '../../assets/icons/Tick.svg?url';
import './CustomCheckbox.css';

interface CustomCheckboxProps {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLLabelElement>) => void;
  className?: string;
}

const CustomCheckbox = ({ checked, onChange, onClick, className }: CustomCheckboxProps) => {
  return (
    <label 
      className={`custom-checkbox-wrapper ${className || ''}`} 
      onClick={onClick}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="custom-checkbox-input"
      />
      <span className="custom-checkbox-custom">
        <img src={TickIcon} alt="" className="custom-checkbox-tick" />
      </span>
    </label>
  );
};

export default CustomCheckbox;

