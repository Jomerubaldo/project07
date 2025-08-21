import { useState } from 'react';

const App = () => {
  const [isClicked, setIsChecked] = useState(false);

  const changeColor = () => {
    setIsChecked(!isClicked);
  };

  return (
    <div className="text-center pt-16">
      <h1 className="text-3xl fond-bold">Color Changer</h1>
      <div className="flex justify-center items-center pt-16 pb-16">
        <div
          className="w-50 h-20 border rounded-md"
          style={{ backgroundColor: isClicked ? 'red' : 'green' }}
        ></div>
      </div>
      <button
        className="bg-gray-500 px-2 py-1 rounded-md"
        onClick={changeColor}
      >
        Change
      </button>
    </div>
  );
};
export default App;
