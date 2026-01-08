import { useRef, useEffect } from "react";

function CardCanvas({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");

    ctx.clearRect(0, 0, 600, 350);

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 600, 350);

    ctx.strokeStyle = "#ff9800";
    ctx.lineWidth = 5;
    ctx.strokeRect(0, 0, 600, 350);

    ctx.fillStyle = "#333";
    ctx.font = "20px sans-serif";

    const labels = ["name","birthday","company","position","email","phone","comment"];
    labels.forEach((k, i) => {
      ctx.fillText(`${k}: ${data[k]}`, 230, 60 + i * 35);
    });

    if (data.image) {
      const img = new Image();
      img.src = URL.createObjectURL(data.image);
      img.onload = () => ctx.drawImage(img, 20, 60, 180, 240);
    }
  }, [data]);

  const download = () => {
    const a = document.createElement("a");
    a.download = "meishi.png";
    a.href = canvasRef.current.toDataURL();
    a.click();
  };

  return (
    <>
      <canvas ref={canvasRef} width={600} height={350} />
      <br /><br />
      <button onClick={download}>画像をダウンロード</button>
    </>
  );
}

export default CardCanvas;