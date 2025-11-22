'use client';

import { useRef, useState, useEffect } from 'react';

export default function SignaturePage() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [ctx, setCtx] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext('2d');
      context.strokeStyle = '#000080';
      context.lineWidth = 2;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      setCtx(context);
    }
  }, []);

  const startDrawing = (e) => {
    if (!ctx) return;
    setIsDrawing(true);
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing || !ctx) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const downloadSignature = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'signature-ouabas-hakima.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const generateStyledSignature = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    ctx.font = 'italic 48px "Brush Script MT", cursive';
    ctx.fillStyle = '#000080';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Ouabas Hakima', canvasRef.current.width / 2, canvasRef.current.height / 2);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '800px',
        width: '100%'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          marginBottom: '10px',
          fontSize: '32px'
        }}>
          Signature Électronique
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '30px',
          fontSize: '18px',
          fontWeight: 'bold'
        }}>
          Ouabas Hakima
        </p>

        <div style={{
          marginBottom: '20px',
          border: '2px solid #667eea',
          borderRadius: '10px',
          overflow: 'hidden',
          background: '#fafafa'
        }}>
          <canvas
            ref={canvasRef}
            width={720}
            height={300}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            style={{
              display: 'block',
              cursor: 'crosshair',
              width: '100%',
              height: 'auto'
            }}
          />
        </div>

        <div style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button
            onClick={generateStyledSignature}
            style={{
              background: '#667eea',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#5568d3'}
            onMouseOut={(e) => e.target.style.background = '#667eea'}
          >
            Générer Signature
          </button>

          <button
            onClick={clearSignature}
            style={{
              background: '#ff6b6b',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#ee5a52'}
            onMouseOut={(e) => e.target.style.background = '#ff6b6b'}
          >
            Effacer
          </button>

          <button
            onClick={downloadSignature}
            style={{
              background: '#51cf66',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#40c057'}
            onMouseOut={(e) => e.target.style.background = '#51cf66'}
          >
            Télécharger
          </button>
        </div>

        <div style={{
          marginTop: '30px',
          padding: '15px',
          background: '#f0f4ff',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#555'
        }}>
          <p style={{ margin: '0 0 10px 0' }}><strong>Instructions:</strong></p>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>Cliquez sur "Générer Signature" pour créer une signature stylisée automatique</li>
            <li>Ou dessinez votre propre signature en maintenant le bouton de la souris enfoncé</li>
            <li>Utilisez "Effacer" pour recommencer</li>
            <li>Cliquez sur "Télécharger" pour sauvegarder votre signature en PNG</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
