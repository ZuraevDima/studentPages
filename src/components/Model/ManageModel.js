import { useState, useRef, useEffect } from 'react';
import './ManageModel.css';

export default function ManageModel() {
  const [activePart, setActivePart] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const imgRef = useRef(null);
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });
  const tooltipRef = useRef(null);

  const modelParts = [
    {
      id: 'el1',
      name: 'Элемент 1',
      description: 'Характеристика элемента 1',
      coords: { cx: 22, cy: 34.3, r: 1.8 },
      color: 'blue'
    },
    {
      id: 'el2',
      name: 'Элемент 2',
      description: 'Характеристика элемента 2',
      coords: { cx: 52.1, cy: 77.6, r: 3.5 },
      color: 'blue'
    },
    {
      id: 'el3',
      name: 'Труба',
      description: 'Диаметр 18, труба',
      type: 'rect',
      coords: { x: 46.7, y: 8, width: 12, height: 23 },
      color: 'blue',
      tooltipPosition: 'bottom'
    },
    {
      id: 'el4',
      name: 'Элемент 4',
      description: 'Характеристика элемента 4',
      coords: { cx: 24.5, cy: 74.3, r: 1 },
      color: 'blue'
    },
    {
      id: 'el5',
      name: 'Элемент 5',
      description: 'Характеристика элемента 5',
      coords: { cx: 18, cy: 75.3, r: 2.2 },
      color: 'blue'
    },
    {
      id: 'el6',
      name: 'Элемент 6',
      description: 'Характеристика элемента 6',
      type: 'rect',
      coords: { x: 67, y: 34.55, width: 4, height: 4.4 },
      color: 'blue'
    },
    {
      id: 'el7',
      name: 'Элемент 7',
      description: 'Характеристика элемента 7',
      type: 'rect',
      coords: { x: 35, y: 86.4, width: 35, height: 6.5 },
      color: 'blue'
    },
    {
      id: 'el8',
      name: 'Элемент 8',
      description: 'Характеристика элемента 8',
      type: 'rect',
      coords: { x: 35, y: 86.4, width: 35, height: 6.5 },
      color: 'blue'
    },
  ];

  useEffect(() => {
    const updateSize = () => {
      if (imgRef.current) {
        setImgSize({
          width: imgRef.current.offsetWidth,
          height: imgRef.current.offsetHeight
        });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    if (imgRef.current) observer.observe(imgRef.current);

    window.addEventListener('resize', updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target)) {
        setActivePart(null);
        setShowDetails(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getAbsoluteCoords = (part) => {
    if (part.type === 'rect') {
      return {
        x: part.coords.x / 100 * imgSize.width,
        y: part.coords.y / 100 * imgSize.height,
        width: part.coords.width / 100 * imgSize.width,
        height: part.coords.height / 100 * imgSize.height
      };
    }
    return {
      cx: part.coords.cx / 100 * imgSize.width,
      cy: part.coords.cy / 100 * imgSize.height,
      r: part.coords.r / 100 * imgSize.width
    };
  };

  const handlePartClick = (part) => {
    setActivePart(part);
    setShowDetails(false);
  };

  return (
    <div className="model-layout">
      <div className="image-container left">
        <img src="/modelImages/leftSide.png" alt="Left View" className="model-image" />
      </div>

      <div className="image-container main">
        <img
          ref={imgRef}
          src="/modelImages/mainSide.png"
          alt="Main View"
          className="model-image"
        />
        {imgSize.width > 0 && (
          <svg className="model-overlay" width={imgSize.width} height={imgSize.height}>
            {modelParts.map(part => {
              const abs = getAbsoluteCoords(part);
              return part.type === 'rect' ? (
                <rect
                  key={part.id}
                  className="part"
                  x={abs.x}
                  y={abs.y}
                  width={abs.width}
                  height={abs.height}
                  fill={part.color}
                  fillOpacity="0.1"
                  stroke={part.color}
                  strokeWidth="0"
                  onClick={() => handlePartClick(part)}
                />
              ) : (
                <circle
                  key={part.id}
                  className="part"
                  cx={abs.cx}
                  cy={abs.cy}
                  r={abs.r}
                  fill={part.color}
                  fillOpacity="0.1"
                  stroke={part.color}
                  strokeWidth="0"
                  onClick={() => handlePartClick(part)}
                />
              );
            })}
          </svg>
        )}
        {activePart && (
          <div
            className="tooltip fixed"
            ref={tooltipRef}
           style={{
              left:
                activePart.tooltipPosition === 'left'
                  ? `${getAbsoluteCoords(activePart).x - 160}px`
                  : activePart.type === 'rect'
                    ? `${getAbsoluteCoords(activePart).x + getAbsoluteCoords(activePart).width + 10}px`
                    : `${getAbsoluteCoords(activePart).cx + 10}px`,
              top:
                activePart.tooltipPosition === 'bottom'
                ? (
                    activePart.type === 'rect'
                      ? `${getAbsoluteCoords(activePart).y + getAbsoluteCoords(activePart).height + 10}px`
                      : `${getAbsoluteCoords(activePart).cy + 10}px`
                  )
                : (
                    activePart.type === 'rect'
                      ? `${getAbsoluteCoords(activePart).y}px`
                      : `${getAbsoluteCoords(activePart).cy}px`
                  )
            }}

          >
            <h4>{activePart.name}</h4>
            <p onClick={() => setShowDetails(prev => !prev)} className="description-toggle">
              {activePart.description}
            </p>
            <div className={`dropdown ${showDetails ? 'open' : ''}`}>
              <p>Дополнительные сведения</p>
            </div>
          </div>
        )}
      </div>

      <div className="image-container right">
        <img src="/modelImages/rightSide.png" alt="Right View" className="model-image" />
      </div>

      <div className="image-container bottom">
        <img src="/modelImages/bottomSide.png" alt="Bottom View" className="model-image" />
      </div>
    </div>
  );
}
