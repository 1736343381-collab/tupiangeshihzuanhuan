import { useState, useEffect } from 'react'
import './PreviewCard.css'

function PreviewCard({ file, outputFormat }) {
  const [previewUrl, setPreviewUrl] = useState(null)
  const [convertedPreviewUrl, setConvertedPreviewUrl] = useState(null)

  useEffect(() => {
    if (file.file) {
      const url = URL.createObjectURL(file.file)
      setPreviewUrl(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [file.file])

  useEffect(() => {
    if (file.convertedBlob) {
      const url = URL.createObjectURL(file.convertedBlob)
      setConvertedPreviewUrl(url)
      return () => URL.revokeObjectURL(url)
    } else {
      setConvertedPreviewUrl(null)
    }
  }, [file.convertedBlob])

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B'
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const getCompressionRatio = () => {
    if (!file.originalInfo || !file.convertedInfo) return null
    const ratio = ((1 - file.convertedInfo.size / file.originalInfo.size) * 100).toFixed(1)
    return ratio > 0 ? `-${ratio}%` : `+${Math.abs(ratio)}%`
  }

  return (
    <div className="preview-card">
      <div className="preview-card__header">
        <h3 className="preview-card__title">图片预览</h3>
        {file.status === 'completed' && (
          <span className="preview-card__badge preview-card__badge--success">
            ✓ 转换完成
          </span>
        )}
        {file.status === 'converting' && (
          <span className="preview-card__badge preview-card__badge--processing">
            ⏳ 转换中...
          </span>
        )}
      </div>

      <div className="preview-card__content">
        <div className="preview-item">
          <div className="preview-item__header">
            <span className="preview-item__label preview-item__label--original">原图</span>
            <span className="preview-item__format">{file.originalFormat?.toUpperCase()}</span>
          </div>
          <div className="preview-item__image">
            {previewUrl && (
              <img src={previewUrl} alt="原图预览" />
            )}
          </div>
          {file.originalInfo && (
            <div className="preview-item__info">
              <span>{file.originalInfo.width} × {file.originalInfo.height}</span>
              <span>{formatFileSize(file.originalInfo.size)}</span>
            </div>
          )}
        </div>

        {file.status === 'completed' && convertedPreviewUrl && (
          <div className="preview-item">
            <div className="preview-item__header">
              <span className="preview-item__label preview-item__label--converted">转换后</span>
              <span className="preview-item__format">{outputFormat.toUpperCase()}</span>
            </div>
            <div className="preview-item__image">
              <img src={convertedPreviewUrl} alt="转换后预览" />
            </div>
            {file.convertedInfo && (
              <div className="preview-item__info">
                <span>{file.convertedInfo.width} × {file.convertedInfo.height}</span>
                <span>{formatFileSize(file.convertedInfo.size)}</span>
                {getCompressionRatio() && (
                  <span className="preview-item__ratio">{getCompressionRatio()}</span>
                )}
              </div>
            )}
          </div>
        )}

        {file.status === 'error' && (
          <div className="preview-card__error">
            <span className="preview-card__error-icon">⚠️</span>
            <p>转换失败: {file.error || '未知错误'}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default PreviewCard
