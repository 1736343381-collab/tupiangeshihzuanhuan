/**
 * 图片格式转换工具
 * 使用 Canvas API 进行图片格式转换
 */

/**
 * 获取图片信息
 */
export async function getImageInfo(file, format = null) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const img = new Image()
      
      img.onload = () => {
        resolve({
          width: img.width,
          height: img.height,
          size: file.size || file.byteLength || 0,
          format: format || (file.type ? file.type.split('/')[1] : null) || (file.name ? file.name.split('.').pop().toLowerCase() : 'unknown')
        })
      }
      
      img.onerror = () => {
        reject(new Error('无法读取图片'))
      }
      
      img.src = e.target.result
    }
    
    reader.onerror = () => {
      reject(new Error('无法读取文件'))
    }
    
    if (file instanceof Blob) {
      reader.readAsDataURL(file)
    } else {
      reader.readAsDataURL(file)
    }
  })
}

/**
 * 将图片转换为指定格式
 */
export async function convertImage(file, targetFormat, quality = 90) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const img = new Image()
      
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')
          
          // 设置画布尺寸
          canvas.width = img.width
          canvas.height = img.height
          
          // 绘制图片
          ctx.drawImage(img, 0, 0)
          
          // 根据目标格式转换
          let mimeType
          let outputQuality = quality / 100
          
          switch (targetFormat.toLowerCase()) {
            case 'jpg':
            case 'jpeg':
              mimeType = 'image/jpeg'
              break
            case 'png':
              mimeType = 'image/png'
              // PNG 不支持质量参数，但可以通过压缩级别控制
              outputQuality = undefined
              break
            case 'webp':
              mimeType = 'image/webp'
              break
            case 'bmp':
              mimeType = 'image/bmp'
              outputQuality = undefined
              break
            case 'gif':
              // GIF 转换需要特殊处理，这里简化为 PNG
              mimeType = 'image/png'
              outputQuality = undefined
              break
            case 'tiff':
              // TIFF 浏览器支持有限，转换为 PNG
              mimeType = 'image/png'
              outputQuality = undefined
              break
            default:
              mimeType = 'image/png'
              outputQuality = undefined
          }
          
          // 转换为 Blob
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob)
              } else {
                reject(new Error('转换失败'))
              }
            },
            mimeType,
            outputQuality
          )
        } catch (error) {
          reject(new Error(`转换错误: ${error.message}`))
        }
      }
      
      img.onerror = () => {
        reject(new Error('无法加载图片'))
      }
      
      img.src = e.target.result
    }
    
    reader.onerror = () => {
      reject(new Error('无法读取文件'))
    }
    
    reader.readAsDataURL(file)
  })
}

/**
 * 验证文件是否为图片
 */
export function isValidImageFile(file) {
  const validTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/bmp',
    'image/tiff',
    'image/svg+xml'
  ]
  
  return validTypes.includes(file.type) || 
         /\.(jpg|jpeg|png|gif|webp|bmp|tiff|svg)$/i.test(file.name)
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
