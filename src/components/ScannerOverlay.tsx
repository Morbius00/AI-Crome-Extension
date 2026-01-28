import React, { useState, useRef, useEffect } from 'react';
import { createWorker } from 'tesseract.js';
import '../styles/input.css';
import { getScreenCaptureDetector, setupKeyboardSecurity } from '../utils/screenCaptureDetection';

const ScannerOverlay: React.FC = () => {
  const [isSelecting, setIsSelecting] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [endPos, setEndPos] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Setup screen capture detection
    const detector = getScreenCaptureDetector();
    const unsubscribe = detector.subscribe((isCapturing) => {
      setIsHidden(isCapturing);
      if (isCapturing) {
        // Immediately close the overlay if screen capture is detected
        window.close();
      }
    });

    // Setup keyboard security
    setupKeyboardSecurity();

    captureScreen();

    return () => {
      unsubscribe();
    };
  }, []);

  const captureScreen = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { mediaSource: 'screen' } as any
      });
      
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();

      video.onloadedmetadata = () => {
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(video, 0, 0);
          stream.getTracks().forEach(track => track.stop());
        }
      };
    } catch (error) {
      console.error('Error capturing screen:', error);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsSelecting(true);
    setStartPos({ x: e.clientX, y: e.clientY });
    setEndPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isSelecting) {
      setEndPos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = async () => {
    if (!isSelecting) return;
    setIsSelecting(false);
    await extractText();
  };

  const extractText = async () => {
    setIsProcessing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const x = Math.min(startPos.x, endPos.x);
    const y = Math.min(startPos.y, endPos.y);
    const width = Math.abs(endPos.x - startPos.x);
    const height = Math.abs(endPos.y - startPos.y);

    const imageData = ctx.getImageData(x, y, width, height);
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx?.putImageData(imageData, 0, 0);

    try {
      const worker = await createWorker('eng');
      const { data: { text } } = await worker.recognize(tempCanvas);
      await worker.terminate();

      // Send text back to popup
      chrome.runtime.sendMessage({
        action: 'textExtracted',
        text: text.trim()
      });

      // Copy to clipboard
      await navigator.clipboard.writeText(text.trim());

      // Close overlay
      window.close();
    } catch (error) {
      console.error('Error extracting text:', error);
      setIsProcessing(false);
    }
  };

  const getSelectionStyle = () => {
    const x = Math.min(startPos.x, endPos.x);
    const y = Math.min(startPos.y, endPos.y);
    const width = Math.abs(endPos.x - startPos.x);
    const height = Math.abs(endPos.y - startPos.y);

    return {
      left: x,
      top: y,
      width,
      height
    };
  };

  return (
    <div className="fixed inset-0 z-[9999] cursor-crosshair bg-black/10">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-40"
      />
      
      <div
        className="absolute inset-0"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {isSelecting && (
          <div
            className="absolute border-2 border-black bg-white/20"
            style={getSelectionStyle()}
          />
        )}
      </div>

      {isProcessing && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70">
          <div className="bg-white p-6 rounded border border-black">
            <div className="flex flex-col items-center gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black" />
              <p className="text-black font-normal">Extracting text...</p>
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-3 rounded border border-black">
        <p className="text-black font-normal text-sm">
          Click and drag to select text
        </p>
      </div>

      <button
        onClick={() => window.close()}
        className="absolute top-4 right-4 bg-white hover:bg-gray-100 text-black px-4 py-2 rounded border border-black transition"
      >
        Cancel
      </button>
    </div>
  );
};

export default ScannerOverlay;
