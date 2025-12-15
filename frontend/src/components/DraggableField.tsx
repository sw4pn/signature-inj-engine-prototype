import { Rnd } from "react-rnd";

interface DraggableFieldProps {
  box: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  onChange: (box: {
    x: number;
    y: number;
    width: number;
    height: number;
  }) => void;
  children: React.ReactNode;
}

const DraggableField: React.FC<DraggableFieldProps> = ({
  box,
  onChange,
  children,
}) => {
  return (
    <Rnd
      size={{ width: box.width, height: box.height }}
      position={{ x: box.x, y: box.y }}
      bounds="parent"
      enableResizing={{
        bottom: true,
        right: true,
        bottomRight: true,
      }}
      dragHandleClassName="drag-handle"
      onDragStop={(_, d) => {
        onChange({ ...box, x: d.x, y: d.y });
      }}
      onResizeStop={(_, __, ref, ___, pos) =>
        onChange({
          x: pos.x,
          y: pos.y,
          width: ref.offsetWidth,
          height: ref.offsetHeight,
        })
      }
      className="absolute border border-slate-100 bg-blue-50/20 rounded shadow-xs cursor-move"
    >
      <div className="relative z-10 drag-handle w-full h-full">{children}</div>
    </Rnd>
  );
};

export default DraggableField;
