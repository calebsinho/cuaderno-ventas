// Lee un QR de una imagen y lo vuelve a dibujar nítido.
import jsQR from 'jsqr';import qrcode from 'qrcode-generator';
const f=jsQR.default||jsQR,g=qrcode.default||qrcode;
export const leer=d=>f(d.data,d.width,d.height)?.data||'';
export const dibujar=t=>{const q=g(0,'M');q.addData(t,'Byte');q.make();const n=q.getModuleCount(),m=4;let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x+m} ${y+m}h1v1h-1z`;
  return`<svg viewBox="0 0 ${n+2*m} ${n+2*m}" shape-rendering="crispEdges" role="img" aria-label="QR para pagar" style="display:block;width:100%;border-radius:12px"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#000"/></svg>`};
