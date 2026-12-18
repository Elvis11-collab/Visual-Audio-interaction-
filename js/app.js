<!DOCTYPE html>
<html lang="pt-BR">
  <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exploração Visual: Canvas Interativo</title>
<style>
  body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }
  canvas { border: 2px solid #333; cursor: crosshair; background-color: #f9f9f9; }
</style>
</head>
<body>
<h2>Tela de Desenho Interativa</h2>
<p>Clique e arraste o mouse para desenhar.</p>
<canvas id="myCanvas" width="800" height="500"></canvas>

<script>
  // Seleção do elemento canvas e obtenção do contexto de renderização 2D
  const canvas = document.getElementById('myCanvas');
  const ctx = canvas.getContext('2d');

  // Variável de estado para rastrear se o mouse está pressionado
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;

  // Função para obter as coordenadas relativas ao canvas
  function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
  x: e.clientX - rect.left,
  y: e.clientY - rect.top
};
}

  // Eventos de interação do mouse
  canvas.addEventListener('mousedown', (e) => {
  isDrawing = true;
  const pos = getMousePos(e);
  lastX = pos.x;
  lastY = pos.y;
});

  canvas.addEventListener('mouseup', () => {
  isDrawing = false;
});

  canvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;

  const pos = getMousePos(e);

  // Configuração do estilo do traço
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.strokeStyle = '#2c3e50';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Atualização das últimas coordenadas
  lastX = pos.x;
  lastY = pos.y;
});
</script>
</body>
</html>
