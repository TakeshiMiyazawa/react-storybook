import "./Modal.css";

interface ModalProps {
  isOpen: boolean;
  options: string[];
  selectedOptions: string[]; // 追加: 選択中の値（複数）
  onToggle: (option: string) => void; // 変更: 選択のトグル
  onConfirm: () => void; // 追加: 確定ボタン
  onClose: () => void;
}

export const Modal = ({
  isOpen,
  options,
  selectedOptions,
  onToggle,
  onConfirm,
  onClose,
}: ModalProps) => {
  if (!isOpen) return null; // 早期リターン
  return (
    <div className={`modal-container`}>
      <div className="modal-content">
        <ul className="modal-options">
          {options.map((option) => (
            <li key={option}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option)}
                  onChange={() => onToggle(option)}
                />
                {option}
              </label>
            </li>
          ))}
        </ul>
        <button onClick={onConfirm} className="modal-confirm-button">
          確定
        </button>
        <button onClick={onClose} className="modal-close-button">
          閉じる
        </button>
      </div>
    </div>
  );
};
