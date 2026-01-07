import './SettingsPanel.css'

function SettingsPanel({
  outputFormat,
  quality,
  onFormatChange,
  onQualityChange,
  onConvert,
  onBatchDownload,
  isConverting,
  conversionProgress,
  hasCompletedFiles
}) {
  const formats = [
    { value: 'jpg', label: 'JPG' },
    { value: 'png', label: 'PNG' },
    { value: 'webp', label: 'WEBP' },
    { value: 'gif', label: 'GIF' },
    { value: 'bmp', label: 'BMP' },
    { value: 'tiff', label: 'TIFF' }
  ]

  const showQualitySlider = ['jpg', 'webp'].includes(outputFormat)

  return (
    <div className="settings-panel">
      <div className="settings-panel__header">
        <h3 className="settings-panel__title">转换设置</h3>
      </div>

      <div className="settings-panel__content">
        <div className="settings-group">
          <label className="settings-label">输出格式</label>
          <select
            className="settings-select"
            value={outputFormat}
            onChange={(e) => onFormatChange(e.target.value)}
            disabled={isConverting}
          >
            {formats.map(format => (
              <option key={format.value} value={format.value}>
                {format.label}
              </option>
            ))}
          </select>
        </div>

        {showQualitySlider && (
          <div className="settings-group">
            <div className="settings-label-row">
              <label className="settings-label">质量</label>
              <span className="settings-value">{quality}</span>
            </div>
            <div className="settings-slider-container">
              <input
                type="range"
                min="1"
                max="100"
                value={quality}
                onChange={(e) => onQualityChange(Number(e.target.value))}
                className="settings-slider"
                disabled={isConverting}
              />
              <div className="settings-slider-labels">
                <span>低</span>
                <span>高</span>
              </div>
            </div>
          </div>
        )}

        {outputFormat === 'png' && (
          <div className="settings-group">
            <div className="settings-label-row">
              <label className="settings-label">压缩级别</label>
              <span className="settings-value">{Math.round((quality / 100) * 9)}</span>
            </div>
            <div className="settings-slider-container">
              <input
                type="range"
                min="0"
                max="9"
                value={Math.round((quality / 100) * 9)}
                onChange={(e) => onQualityChange(Math.round((Number(e.target.value) / 9) * 100))}
                className="settings-slider"
                disabled={isConverting}
              />
              <div className="settings-slider-labels">
                <span>低</span>
                <span>高</span>
              </div>
            </div>
          </div>
        )}

        {isConverting && (
          <div className="settings-progress">
            <div className="settings-progress__bar">
              <div 
                className="settings-progress__fill"
                style={{ width: `${conversionProgress}%` }}
              />
            </div>
            <span className="settings-progress__text">
              {Math.round(conversionProgress)}%
            </span>
          </div>
        )}

        <div className="settings-actions">
          <button
            className="btn btn--primary"
            onClick={onConvert}
            disabled={isConverting}
          >
            {isConverting ? '转换中...' : '开始转换'}
          </button>
          
          {hasCompletedFiles && (
            <button
              className="btn btn--secondary"
              onClick={onBatchDownload}
              disabled={isConverting}
            >
              下载全部
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel
