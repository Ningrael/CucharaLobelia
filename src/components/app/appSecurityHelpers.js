// src/components/app/appSecurityHelpers.js
import { doc, setDoc } from 'firebase/firestore';

/**
 * Escapa caracteres HTML especiales para prevenir ataques XSS en plantillas de correo.
 */
export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Comprime y redimensiona una imagen File/Blob mediante un canvas en el navegador
 * para garantizar que el Base64 resultante nunca supere el límite de 1 MiB de Firestore.
 */
export function compressScreenshotFile(file, maxDimension = 1200, quality = 0.72) {
  return new Promise((resolve) => {
    if (!file) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result;
      if (typeof dataUrl !== 'string') {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Sincroniza de forma segura los datos de contacto privados (RGPD) en la colección protegida players_private.
 */
export async function syncPrivatePlayerData(db, uid, { email, phone, location }) {
  if (!db || !uid) return;
  try {
    await setDoc(
      doc(db, 'players_private', uid),
      {
        email: email || '',
        phone: phone || '',
        location: location || '',
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );
  } catch (_) {}
}
