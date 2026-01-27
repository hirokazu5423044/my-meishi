import { useState } from "react";
import CardCanvas from "./CardCanvas";

function App() {
  const [data, setData] = useState({
    name: "",
    birthday: "",
    company: "",
    position: "",
    email: "",
    phone: "",
    comment: "",
    image: null
  });

  const [bgColor, setBgColor] = useState("#ffffff");
  const [orientation, setOrientation] = useState("horizontal");
  const update = (key, value) => setData({ ...data, [key]: value });

  return (
    <div className="container">
      <h1>名刺作成ツール</h1>

      <div className="form-grid">
        {["name","birthday","company","position","email","phone","comment"].map(k =>
          <input key={k} placeholder={k} onChange={e => update(k, e.target.value)} />
        )}
      </div>

      <div className="controls">
        <input type="file" onChange={e => update("image", e.target.files[0])} />
        <select onChange={e => setBgColor(e.target.value)}>
          <option value="#ffffff">背景：白</option>
          <option value="#ffe6b3">背景：オレンジ</option>
          <option value="#e6f0ff">背景：青</option>
          <option value="#e8f5e9">背景：グリーン</option>
          <option value="#fce4ec">背景：ピンク</option>
          <option value="#ede7f6">背景：パープル</option>
        </select>
        <select onChange={e => setOrientation(e.target.value)}>
          <option value="horizontal">横型</option>
          <option value="vertical">縦型</option>
        </select>
      </div>

      <div className="preview">
        <CardCanvas data={data} bgColor={bgColor} orientation={orientation} />
      </div>
    </div>
  );
}

export default App;