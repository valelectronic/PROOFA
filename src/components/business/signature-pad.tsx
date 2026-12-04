"use client";

import { useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Check, Eraser, PenLine, RotateCcw } from "lucide-react";

interface SignaturePadProps {
  signature: string | null;
  signatureSaved: boolean;
  onSave: (signature: string) => void;
  onClear: () => void;
  onChange: () => void;
  onDrawnChange: (drawn: boolean) => void;
}

export default function SignaturePad({
  signature,
  signatureSaved,
  onSave,
  onClear,
  onChange,
  onDrawnChange,
}: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const hasDrawn = useRef(false);

  const [drawingStarted, setDrawingStarted] = useState(false);

  function getCanvasPosition(
    event: ReactPointerEvent<HTMLCanvasElement>
  ) {
    const canvas = canvasRef.current;

    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function handlePointerDown(
    event: ReactPointerEvent<HTMLCanvasElement>
  ) {
    const canvas = canvasRef.current;

    if (!canvas) return;

    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);

    const context = canvas.getContext("2d");
    const position = getCanvasPosition(event);

    if (!context || !position) return;

    isDrawing.current = true;
    hasDrawn.current = true;

    setDrawingStarted(true);
    onDrawnChange(true);

    context.beginPath();
    context.moveTo(position.x, position.y);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = 5;
    context.strokeStyle = "#111827";

    context.lineTo(position.x + 0.1, position.y + 0.1);
    context.stroke();
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLCanvasElement>
  ) {
    if (!isDrawing.current) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const position = getCanvasPosition(event);

    if (!context || !position) return;

    event.preventDefault();

    context.lineTo(position.x, position.y);
    context.stroke();
  }

  function handlePointerEnd(
    event: ReactPointerEvent<HTMLCanvasElement>
  ) {
    isDrawing.current = false;

    const canvas = canvasRef.current;

    if (canvas?.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (hasDrawn.current) {
      onChange();
    }
  }

  function clearSignature() {
    const canvas = canvasRef.current;

    if (canvas) {
      const context = canvas.getContext("2d");
      context?.clearRect(0, 0, canvas.width, canvas.height);
    }

    hasDrawn.current = false;
    isDrawing.current = false;

    setDrawingStarted(false);
    onDrawnChange(false);
    onClear();
    onChange();
  }

  function saveSignature() {
    const canvas = canvasRef.current;

    if (!canvas || !hasDrawn.current) return;

    const signatureData = canvas.toDataURL("image/png");

    onSave(signatureData);
    onChange();
  }

  function redrawSignature() {
    clearSignature();
  }

  return (
    <div className="border-t border-gray-100 pt-5">
      <div className="mb-4 flex items-center gap-3">
        <PenLine size={20} className="text-blue-600" />

        <div>
          <h3 className="font-semibold">Authorised signature</h3>
          <p className="text-sm text-gray-500">
            Sign below. Your signature will appear on your receipts.
          </p>
        </div>
      </div>

      {signatureSaved && signature ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-green-800">
              Signature saved
            </span>

            <span className="flex items-center gap-1 text-xs text-green-700">
              <Check size={14} />
              Ready to use
            </span>
          </div>

          <div className="flex min-h-28 items-center justify-center rounded-xl border border-gray-200 bg-white p-3">
            <img
              src={signature}
              alt="Saved authorised signature"
              className="max-h-24 max-w-full object-contain"
            />
          </div>

          <button
            type="button"
            onClick={redrawSignature}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            <RotateCcw size={15} />
            Redraw signature
          </button>
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border border-gray-300 bg-white">
            <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-4 py-3">
              <span className="text-xs font-medium text-gray-500">
                SIGN HERE
              </span>

              <span className="text-xs text-gray-400">
                Use your finger, mouse or stylus
              </span>
            </div>

            <canvas
              ref={canvasRef}
              width={1200}
              height={300}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className="block h-36 w-full cursor-crosshair touch-none sm:h-44"
              aria-label="Draw your authorised signature here"
            />

            <div className="mx-5 border-t border-dashed border-gray-300" />

            <p className="px-5 py-2 text-xs text-gray-400">
              Authorised signature
            </p>
          </div>

          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={clearSignature}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              <Eraser size={16} />
              Clear
            </button>

            <button
              type="button"
              onClick={saveSignature}
              disabled={!drawingStarted}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check size={16} />
              Save signature
            </button>
          </div>
        </>
      )}

      <p className="mt-3 text-xs leading-5 text-gray-500">
        This signature is intended for your business receipts. It will not be
        displayed on the public Marketing Post.
      </p>
    </div>
  );
}