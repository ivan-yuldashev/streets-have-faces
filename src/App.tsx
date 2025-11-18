import "./main.css";

import PORTRAIT from "./assets/bg.webp";
import AUDIO from "./assets/audio.mp3";

function App() {
  return (
    <div className="flex justify-center items-center h-full bg-black">
      <div className="flex flex-col justify-center items-center">
        <img
          src={PORTRAIT}
          alt="Портрет генерала Александра Степановича Костицына"
        />
        <audio src={AUDIO} controls={true} />
      </div>
    </div>
  );
}

export default App;
