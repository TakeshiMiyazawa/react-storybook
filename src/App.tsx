import { useState } from "react";
import { SearchInput } from "./components/SearchInput";
import { Modal } from "./components/Modal";

function App() {
  // テキストボックスの値
  const [value, setValue] = useState("");

  // モーダルの開閉状態
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  // 選択肢リスト
  const options = ["選択肢1", "選択肢2", "選択肢3"];

  // ボタンクリック → モーダルを開く
  const handleButtonClick = () => {
    setIsModalOpen(true);
  };

  // 選択肢をクリック → 値をセットしてモーダルを閉じる
  // const handleToggle = (option: string) => {
  //   setSelectedOptions(
  //     (prev) =>
  //       prev.includes(option)
  //         ? prev.filter((o) => o !== option) // 既にあれば削除
  //         : [...prev, option], // なければ追加
  //   );
  // };

  const handleToggle = (option: string) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option],
    );
  };
  // if (selectedOptions.includes(option)) {
  //   setSelectedOptions(selectedOptions.filter((o) => o !== option));
  // } else {
  //   setSelectedOptions([...selectedOptions, option]); // ← 古い値かも
  // }

  const handleConfirm = () => {
    const sortedOptions = options.filter((o) => selectedOptions.includes(o));
    setValue(sortedOptions.join(", ")); // カンマ区切りで表示
    setIsModalOpen(false);
  };

  // モーダルを閉じる
  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React コンポーネント演習</h1>

      <SearchInput value={value} onButtonClick={handleButtonClick} />

      <Modal
        isOpen={isModalOpen}
        options={options}
        selectedOptions={selectedOptions}
        onToggle={handleToggle}
        onConfirm={handleConfirm}
        onClose={handleClose}
      />
    </div>
  );
}

export default App;
