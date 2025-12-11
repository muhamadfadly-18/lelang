'use client';

export default function SliderControls() {
  return (
    <div className="slider-controls">
      <button type="button" className="slider-btn hover:no-underline">
        <i className="fas fa-chevron-left"></i>
      </button>

      <div className="slider-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
      </div>

      <button type="button" className="slider-btn hover:no-underline">
        <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
}
