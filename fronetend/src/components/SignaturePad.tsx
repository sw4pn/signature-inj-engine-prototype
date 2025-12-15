import { useRef } from "react";

export default function SignaturePad({
  onSave,
}: {
  onSave: (dataUrl: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);

  const start = () => {
    drawingRef.current = true;
  };
  const stop = () => {
    drawingRef.current = false;
    const url = canvasRef.current!.toDataURL();
    onSave(url);
  };

  const draw = (e: React.MouseEvent) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={120}
      className="border bg-white border-slate-300 rounded-xl cursor-crosshair touch-none"
      onMouseDown={start}
      onMouseUp={stop}
      onMouseMove={draw}
    />
  );
}
