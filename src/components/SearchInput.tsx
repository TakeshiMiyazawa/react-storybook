import "./SearchInput.css";
import { FiSearch } from "react-icons/fi";

interface SearchInputProps {
  value: string; // テキストボックスの値
  onButtonClick: () => void; // ボタンクリック時のハンドラ
}

export const SearchInput = ({ value, onButtonClick }: SearchInputProps) => {
  return (
    <div className="search-input-container">
      {/* ここにinputとbuttonを配置 */}
      <input type="text" value={value} tabIndex={-1} readOnly />
      <button onClick={onButtonClick} className="search-input-button">
        <FiSearch />
      </button>
    </div>
  );
};
