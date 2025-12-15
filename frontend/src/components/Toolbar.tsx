import { RxDragHandleDots2 } from "react-icons/rx";
import type { FieldType } from "../types";

interface ToolbarProps {
  onAdd: (fieldType: FieldType) => void;
}

const fields: FieldType[] = ["text", "radio", "signature", "date", "image"];

const Toolbar: React.FC<ToolbarProps> = ({ onAdd }) => {
  return (
    <div className="grid p-2 grid-cols-1 lg:grid-cols-2 gap-y-3 gap-x-4">
      {fields.map((field) => (
        <button
          key={field}
          onClick={() => onAdd(field)}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData("fieldType", field);
          }}
          className="min-w-24 p-3 border border-slate-300 group rounded cursor-move bg-slate-100 hover:bg-slate-200 text-sm max-w-max capitalize relative text-slate-500 font-medium"
        >
          <RxDragHandleDots2
            size={20}
            className="h-full absolute top-0 -left-0.5 bottom-0 text-gray-400/60 hidden group-hover:inline-block"
          />
          {field}
        </button>
      ))}
    </div>
  );
};

export default Toolbar;
