import { useRef, type FC } from "react";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

interface PdfViewerProps {
  onReady: (rect: DOMRect) => void;
}

const PdfViewer: FC<PdfViewerProps> = ({ onReady }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative w-full flex justify-center">
      <div ref={wrapperRef}>
        <Document file="/sample.pdf">
          <Page
            pageNumber={1}
            onRenderSuccess={() => {
              if (wrapperRef.current) {
                onReady(wrapperRef.current.getBoundingClientRect());
              }
            }}
          />
        </Document>
      </div>
    </div>
  );
};

export default PdfViewer;
