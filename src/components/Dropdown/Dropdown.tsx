import { useState, useRef, useEffect } from 'react';
import ArrowBottomIcon from '../../assets/icons/arrow-bottom.svg?url';
import './Dropdown.css';

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  icon: string | React.ReactNode;
  label: string;
  options: DropdownOption[];
  value?: string;
  onSelect?: (value: string) => void;
}

const Dropdown = ({ icon, label, options, value, onSelect }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (optionValue: string) => {
    onSelect?.(optionValue);
    setIsOpen(false);
  };

  const displayLabel = value 
    ? options.find(opt => opt.value === value)?.label || label
    : label;

  const renderIcon = () => {
    if (typeof icon === 'string' && icon.endsWith('.svg')) {
      return <img src={icon} alt="" className="dropdown-icon-img" />;
    }
    if (typeof icon === 'string') {
      return <span className="dropdown-icon-text">{icon}</span>;
    }
    return <span className="dropdown-icon-content">{icon}</span>;
  };

  return (
    <div className="dropdown" ref={dropdownRef}>
      <button
        className="dropdown-button"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <span className="dropdown-icon">{renderIcon()}</span>
        <span className="dropdown-label">{displayLabel}</span>
        <img 
          src={ArrowBottomIcon} 
          alt="" 
          className={`dropdown-arrow ${isOpen ? 'open' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className={`dropdown-item ${value === option.value ? 'selected' : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;

