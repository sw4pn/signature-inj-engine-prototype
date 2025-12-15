import SignaturePad from "./SignaturePad.js";

interface Props {
  onClose: () => void;
  onSave: (dataUrl: string) => void;
}

export default function SignatureModal({ onClose, onSave }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg w-100 lg:w-120 p-5 shadow-lg">
        <h2 className="font-semibold mb-6 border-b border-gray-200 pb-3 text-center">
          Add Signature
        </h2>

        <div className="flex flex-col items-center">
          {/* Draw */}
          <SignaturePad onSave={onSave} />

          <div className="my-3 text-center text-xs text-slate-400">OR</div>

          {/* Upload */}
          <div className="">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onload = () => {
                  onSave(reader.result as string);
                };
                reader.readAsDataURL(file);
              }}
              className="border p-1 text-sm text-slate-500 border-gray-400 rounded-2xl"
            />
          </div>
        </div>

        <button
          className="mt-8 cursor-pointer text-xs text-red-500 text-center w-full underline"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
