import { useState } from "react";

type Omikuji = {
  result: string;
  message: string;
};

const omikujiList: Omikuji[] = [
  { result: "大吉", message: "今日は思い切って動くと◎" },
  { result: "中吉", message: "落ち着いて進めると良い日" },
  { result: "小吉", message: "小さな嬉しいことがありそう" },
  { result: "吉", message: "いつも通りがいちばん" },
  { result: "末吉", message: "焦らずゆっくり進もう" },
  { result: "凶", message: "今日は休むのも大事" },
];

function App() {
  const [omikuji, setOmikuji] = useState<Omikuji | null>(null);

  const drawOmikuji = () => {
    const randomIndex = Math.floor(Math.random() * omikujiList.length);
    setOmikuji(omikujiList[randomIndex]);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-orange-50">
      <h1 className="text-3xl font-bold mb-6">今日のおみくじ</h1>

      <button
        onClick={drawOmikuji}
        className="px-6 py-3 bg-red-500 text-white rounded-xl shadow hover:bg-red-600"
      >
        おみくじを引く
      </button>

      {omikuji && (
        <div className="mt-8 text-center">
          <p className="text-4xl font-bold">{omikuji.result}</p>
          <p className="mt-2 text-lg text-gray-700">{omikuji.message}</p>
        </div>
      )}
    </div>
  );
}

export default App;
