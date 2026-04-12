import { useState, useRef } from 'react';
import { Camera, X, ImagePlus } from 'lucide-react';
import { useLanguage } from '../utils/language';

// 目标大小先按 20KB 控制。
// 这里是“尽量逼近”的目标，不是强制上限。
const TARGET_IMAGE_SIZE_BYTES = 20 * 1024;

// 把 Data URL 重新加载成浏览器可绘制的 Image 对象，
// 这样后面才能画到 canvas 上再做压缩。
function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Failed to load image'));
    image.src = source;
  });
}

// canvas.toBlob 是回调式 API，这里包成 Promise，
// 便于在压缩流程里用 async/await 顺序控制。
function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
        return;
      }

      reject(new Error('Failed to compress image'));
    }, type, quality);
  });
}

// 把 Blob 再转回 base64 Data URL。
// 当前项目的图片字段直接存进 localStorage，
// 所以最终仍然要回到 base64 字符串格式。
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read compressed image'));
    reader.readAsDataURL(blob);
  });
}

async function compressImage(file) {
  // 先把原始文件读成 Data URL，再加载到 Image 中。
  // 这样不改外部结构，压缩前后都沿用现有 base64 流程。
  const originalDataUrl = await blobToDataUrl(file);
  const image = await loadImage(originalDataUrl);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  // 极少数环境下如果拿不到 2D context，
  // 直接回退原图，避免上传流程中断。
  if (!context) {
    return originalDataUrl;
  }

  // 初始使用原图尺寸，再在循环里逐步缩小。
  let width = image.width;
  let height = image.height;

  // 从相对保守的质量开始压，避免第一次就糊得太厉害。
  let quality = 0.82;
  let compressedBlob = file;

  // PNG 在拍照场景下通常体积偏大，转成 JPEG 更容易显著压缩。
  // 其他格式优先沿用原始类型；如果拿不到类型则回退 JPEG。
  const mimeType = file.type === 'image/png' ? 'image/jpeg' : (file.type || 'image/jpeg');

  // 最多尝试 8 次，每次都同时做两件事：
  // 1. 降低画质
  // 2. 缩小分辨率
  // 这样能在体积和可读性之间做一个折中。
  for (let attempt = 0; attempt < 8; attempt += 1) {
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    compressedBlob = await canvasToBlob(canvas, mimeType, quality);

    // 达到目标大小就提前结束，避免继续压缩导致画质无谓下降。
    if (compressedBlob.size <= TARGET_IMAGE_SIZE_BYTES) {
      break;
    }

    // 这里设置了一个“最小画质地板” 0.35，
    // 不会无限制往更低质量压。
    // 同时每轮把宽高缩到上一次的 85%。
    quality = Math.max(0.35, quality - 0.1);
    width *= 0.85;
    height *= 0.85;
  }

  // 最终返回压缩后的 base64，继续复用现有预览和存储逻辑。
  return blobToDataUrl(compressedBlob);
}

export function CameraCapture({ onCapture, currentImage }) {
  const [preview, setPreview] = useState(currentImage || null);
  const fileInputRef = useRef(null);
  const { t } = useLanguage();

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        // 优先走压缩流程，压完后再更新预览和表单值。
        const base64 = await compressImage(file);
        setPreview(base64);
        onCapture(base64);
      } catch {
        // 如果压缩流程出错，则回退到原始读图逻辑，
        // 保证用户至少还能正常上传，不会因为压缩失败而阻塞。
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result;
          setPreview(base64);
          onCapture(base64);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onCapture(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {t('plantPhoto') || 'Plant Photo'}
      </label>
      
      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Plant preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
          >
            <Camera className="text-gray-400" size={24} />
            <span className="text-sm text-gray-600">{t('takePhoto') || 'Take Photo'}</span>
          </button>
          
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
          >
            <ImagePlus className="text-gray-400" size={24} />
            <span className="text-sm text-gray-600">{t('chooseFromGallery') || 'Choose from Gallery'}</span>
          </button>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
