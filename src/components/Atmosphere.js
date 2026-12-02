import React from 'react';

const Atmosphere = () => {
  return (
    <>
      <div className="fixed inset-0 architectural-grid pointer-events-none z-0" />
      <div className="fixed inset-0 architectural-grid-lit pointer-events-none z-0" />
      <div id="cursor-spotlight" className="fixed inset-0 pointer-events-none z-0" />
      <div className="fixed inset-0 film-grain pointer-events-none z-0" />
      <div
        id="kashmir-topo"
        className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
      >
        <svg viewBox="0 0 800 500" className="w-full max-w-[920px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M120 340C190 290 240 190 340 185C440 180 490 265 595 245C665 232 710 175 750 140" stroke="var(--topo-stroke)" strokeWidth="1" />
          <path d="M95 375C180 320 235 215 345 210C455 205 505 295 615 270C685 254 730 195 770 165" stroke="var(--topo-stroke)" strokeWidth="1" />
          <path d="M155 305C215 260 255 165 340 160C425 155 475 235 570 218C635 206 675 155 715 120" stroke="var(--topo-stroke)" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M210 270C250 230 280 140 342 136C404 132 450 205 535 190C590 180 625 138 665 105" stroke="var(--topo-stroke)" strokeWidth="1" />
          <circle cx="342" cy="185" r="2.5" fill="var(--accent-kashmir)" fillOpacity="0.45" />
          <text x="352" y="188" fill="var(--accent-kashmir)" fillOpacity="0.45" fontFamily="JetBrains Mono, monospace" fontSize="9">
            34.0837° N, 74.7973° E · SRINAGAR
          </text>
        </svg>
      </div>
    </>
  );
};

export default Atmosphere;
