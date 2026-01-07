import { useState, useRef, useCallback } from 'react'
import './UploadArea.css'

function UploadArea({ onFilesSelected, isProcessing }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragEnter = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (isProcessing) return

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFiles(files)
    }
  }, [isProcessing])

  const handleFiles = useCallback((files) => {
    const imageFiles = Array.from(files).filter(file => 
      file.type.startsWith('image/')
    )
    
    if (imageFiles.length === 0) {
      alert('请选择图片文件')
      return
    }

    onFilesSelected(imageFiles)
  }, [onFilesSelected])

  const handleFileInputChange = useCallback((e) => {
    const files = e.target.files
    if (files.length > 0) {
      handleFiles(files)
    }
    // 重置input，允许重复选择同一文件
    e.target.value = ''
  }, [handleFiles])

  const handleClick = useCallback(() => {
    if (!isProcessing) {
      fileInputRef.current?.click()
    }
  }, [isProcessing])

  return (
    <div
      className={`upload-area ${isDragging ? 'upload-area--dragging' : ''} ${isProcessing ? 'upload-area--processing' : ''}`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileInputChange}
        className="upload-area__input"
      />
      
      <div className="upload-area__content">
        <div className="upload-area__icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <h2 className="upload-area__title">
          {isDragging ? '释放以上传' : '拖拽图片到这里'}
        </h2>
        <p className="upload-area__subtitle">
          或 <span className="upload-area__link">点击选择文件</span>
        </p>
        <p className="upload-area__hint">
          支持 JPG、PNG、WEBP、GIF、SVG、BMP、TIFF 等格式
        </p>
      </div>
    </div>
  )
}

export default UploadArea
