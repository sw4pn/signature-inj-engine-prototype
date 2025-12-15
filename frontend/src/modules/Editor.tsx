import { useCallback, useState } from "react";
import DraggableField from "../components/DraggableField";
import PdfViewer from "../components/PdfViewer";
import Toolbar from "../components/Toolbar";
import type { FieldType, NormalizedField } from "../types";
import { fromNormalized, toNormalized } from "../utils/coordinates";
import { nanoid } from "nanoid";
import FieldRenderer from "../components/FieldRenderer";
import SignatureModal from "../components/SignatureModal";
import { signPdf } from "../service/signPdf";

interface PixelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

const FIELD_DEFAULT_SIZES: Record<FieldType, PixelBox> = {
  text: { width: 150, height: 40, x: 0, y: 0 },
  date: { width: 140, height: 40, x: 0, y: 0 },
  signature: { width: 180, height: 60, x: 0, y: 0 },
  image: { width: 120, height: 80, x: 0, y: 0 },
  radio: { width: 20, height: 20, x: 0, y: 0 },
};

const Editor = () => {
  const [pageRect, setPageRect] = useState<DOMRect | null>(null);
  const [fields, setFields] = useState<NormalizedField[]>([]);
  const [activeSignatureField, setActiveSignatureField] =
    useState<NormalizedField | null>(null);

  /**
   * When PDF is rendered
   */
  const handlePdfReady = useCallback((rect: DOMRect) => {
    setPageRect(rect);
  }, []);

  /**
   * Add new field
   */
  const addField = (type: FieldType) => {
    if (!pageRect) return;
    const id = nanoid();

    const size = FIELD_DEFAULT_SIZES[type];
    const initialPixelBox: PixelBox = {
      x: pageRect.width * 0.1,
      y: pageRect.height * 0.1,
      width: size.width,
      height: size.height,
    };

    const normalized = toNormalized(initialPixelBox, pageRect);

    setFields((prev) => [
      ...prev,
      {
        id,
        type,
        page: 1,
        ...normalized,
      },
    ]);
  };

  /**
   * When user drags / resizes a field
   */
  const updateBox = (id: string, box: PixelBox) => {
    if (!pageRect) return;

    const normalized = toNormalized(box, pageRect);

    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...normalized } : f))
    );
  };

  const addFieldAtPosition = (
    type: FieldType,
    clientX: number,
    clientY: number
  ) => {
    if (!pageRect) return;

    const id = nanoid();

    // Convert viewport coordinates → PDF overlay coordinates
    const x = clientX - pageRect.left;
    const y = clientY - pageRect.top;

    const size = FIELD_DEFAULT_SIZES[type];
    const width = size.width;
    const height = size.height;

    const normalized = toNormalized(new DOMRect(x, y, width, height), pageRect);

    setFields((prev) => [
      ...prev,
      {
        id,
        type,
        page: 1,
        ...normalized,
      },
    ]);
  };

  async function handleSign() {
    const signatureField = fields.find((f) => f.type === "signature");
    if (!signatureField || !signatureField?.signatureDataUrl) {
      alert("Please add a signature field first.");
      return;
    }

    const res = await signPdf({
      pdfId: "sample",
      fields,
    });
    window.open(res.signedPdfUrl, "_blank");
  }

  const saveSignature = (dataUrl: string) => {
    if (!activeSignatureField) return;

    setFields((prev) =>
      prev.map((f) =>
        f.id === activeSignatureField.id
          ? { ...f, signatureDataUrl: dataUrl }
          : f
      )
    );

    setActiveSignatureField(null);
  };

  return (
    <>
      <div className="flex flex-col ">
        <div className="flex-1 overflow-auto flex justify-between h-full p-4">
          <div className="flex justify-center flex-1">
            <div className="relative shadow-lg rounded overflow-auto max-h-[calc(100vh-72px)]">
              <PdfViewer onReady={handlePdfReady} />
              {pageRect && (
                <div
                  className="absolute top-0 left-0"
                  style={{
                    width: pageRect.width,
                    height: pageRect.height,
                    zIndex: 10,
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const fieldType = e.dataTransfer.getData(
                      "fieldType"
                    ) as FieldType;
                    if (!fieldType) return;

                    addFieldAtPosition(fieldType, e.clientX, e.clientY);
                  }}
                >
                  {fields.map((field) => {
                    const box = fromNormalized(field, pageRect);

                    return (
                      <DraggableField
                        key={field.id}
                        box={box}
                        onChange={(b: PixelBox) => updateBox(field.id, b)}
                      >
                        <div
                          className="w-full h-full p-2"
                          onClick={() => {
                            if (field.type === "signature") {
                              setActiveSignatureField(field);
                            }
                          }}
                        >
                          <FieldRenderer
                            field={field}
                            onValueChange={(value) =>
                              setFields((prev) =>
                                prev.map((f) =>
                                  f.id === field.id ? { ...f, value } : f
                                )
                              )
                            }
                          />
                        </div>
                      </DraggableField>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className="bg-white py-8 px-4">
            <div className="flex justify-center pb-3 mb-3 border-b border-gray-200">
              <button
                onClick={handleSign}
                className="px-4 py-2 bg-sky-800 hover:bg-sky-700 font-medium cursor-pointer text-white rounded"
              >
                Submit Document
              </button>
            </div>
            <Toolbar onAdd={addField} />
          </div>
        </div>
      </div>
      {activeSignatureField && (
        <SignatureModal
          onClose={() => setActiveSignatureField(null)}
          onSave={saveSignature}
        />
      )}
    </>
  );
};

export default Editor;
