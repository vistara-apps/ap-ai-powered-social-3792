import React, { useRef, useEffect } from 'react';
import { useData } from '../context/DataContext';

const NetworkVisualization: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { networkData } = useData();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      networkData.forEach(node => {
        node.connections.forEach(connId => {
          const connectedNode = networkData.find(n => n.id === connId);
          if (connectedNode) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(connectedNode.x, connectedNode.y);
            ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      // Draw nodes
      networkData.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
        
        // Add glow effect
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Add label
        ctx.fillStyle = 'white';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + node.size + 20);
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [networkData]);

  return (
    <div className="bg-dark-surface rounded-xl p-6 border border-dark-border">
      <h3 className="text-lg font-semibold text-white mb-4">Network Visualization</h3>
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="w-full h-96 bg-dark-bg rounded-lg"
        />
        <div className="absolute top-4 right-4 space-y-2">
          <div className="flex items-center text-sm text-gray-400">
            <div className="w-3 h-3 bg-brand-purple rounded-full mr-2"></div>
            AI Nodes
          </div>
          <div className="flex items-center text-sm text-gray-400">
            <div className="w-3 h-3 bg-brand-blue rounded-full mr-2"></div>
            Content
          </div>
          <div className="flex items-center text-sm text-gray-400">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            Users
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkVisualization;