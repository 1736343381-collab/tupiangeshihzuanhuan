import './FileList.css'

function FileList({ files, onRemove, onDownload }) {
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B'
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <span className="file-item__status-icon file-item__status-icon--success">✓</span>
      case 'converting':
        return <span className="file-item__status-icon file-item__status-icon--processing">⏳</span>
      case 'error':
        return <span className="file-item__status-icon file-item__status-icon--error">✕</span>
      default:
        return <span className="file-item__status-icon file-item__status-icon--pending">○</span>
    }
  }

  return (
    <div className="file-list">
      <div className="file-list__header">
        <h3 className="file-list__title">文件列表 ({files.length})</h3>
      </div>
      <div className="file-list__content">
        {files.map((fileObj, index) => (
          <div key={fileObj.id} className="file-item">
            <div className="file-item__info">
              <div className="file-item__status">
                {getStatusIcon(fileObj.status)}
              </div>
              <div className="file-item__details">
                <div className="file-item__name">{fileObj.file.name}</div>
                <div className="file-item__meta">
                  {fileObj.originalInfo && (
                    <span>{fileObj.originalInfo.width} × {fileObj.originalInfo.height}</span>
                  )}
                  {fileObj.originalInfo && (
                    <span>{formatFileSize(fileObj.originalInfo.size)}</span>
                  )}
                  {fileObj.status === 'completed' && fileObj.convertedInfo && (
                    <span className="file-item__converted-size">
                      → {formatFileSize(fileObj.convertedInfo.size)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="file-item__actions">
              {fileObj.status === 'completed' && (
                <button
                  className="file-item__btn file-item__btn--download"
                  onClick={() => onDownload(fileObj.id)}
                  title="下载"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </button>
              )}
              <button
                className="file-item__btn file-item__btn--remove"
                onClick={() => onRemove(fileObj.id)}
                title="删除"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FileList
