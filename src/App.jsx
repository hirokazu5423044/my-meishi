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
      </div>

      <div className="preview">
        <CardCanvas data={data} />
      </div>
    </div>
  );
}

export default App;