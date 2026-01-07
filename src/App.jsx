import { useState, useCallback } from 'react'
import Header from './components/Header'
import UploadArea from './components/UploadArea'
import PreviewCard from './components/PreviewCard'
import SettingsPanel from './components/SettingsPanel'
import FileList from './components/FileList'
import { convertImage, getImageInfo } from './utils/imageConverter'
import './App.css'

function App() {
  const [files, setFiles] = useState([])
  const [outputFormat, setOutputFormat] = useState('jpg')
  const [quality, setQuality] = useState(90)
  const [isConverting, setIsConverting] = useState(false)
  const [conversionProgress, setConversionProgress] = useState(0)

  const handleFilesSelected = useCallback(async (selectedFiles) => {
    const newFiles = Array.from(selectedFiles).map(file => ({
      id: Date.now() + Math.random(),
      file,
      originalFormat: file.name.split('.').pop().toLowerCase(),
      status: 'pending', // pending, converting, completed, error
      originalInfo: null,
      convertedBlob: null,
      convertedInfo: null,
      error: null
    }))
    
    // 先添加文件到列表
    setFiles(prev => [...prev, ...newFiles])
    
    // 异步加载图片信息
    for (const fileObj of newFiles) {
      try {
        const info = await getImageInfo(fileObj.file)
        setFiles(prev => prev.map(f => 
          f.id === fileObj.id ? { ...f, originalInfo: info } : f
        ))
      } catch (error) {
        console.error('获取图片信息失败:', error)
        setFiles(prev => prev.map(f => 
          f.id === fileObj.id 
            ? { ...f, status: 'error', error: '无法读取图片信息' } 
            : f
        ))
      }
    }
  }, [])

  const handleRemoveFile = useCallback((fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
  }, [])

  const handleConvert = useCallback(async () => {
    if (files.length === 0 || isConverting) return

    setIsConverting(true)
    setConversionProgress(0)

    const totalFiles = files.length
    let completed = 0

    for (const fileObj of files) {
      if (fileObj.status === 'completed') {
        completed++
        setConversionProgress((completed / totalFiles) * 100)
        continue
      }

      try {
        setFiles(prev => prev.map(f => 
          f.id === fileObj.id ? { ...f, status: 'converting' } : f
        ))

        const convertedBlob = await convertImage(
          fileObj.file,
          outputFormat,
          quality
        )

        const convertedInfo = await getImageInfo(convertedBlob, outputFormat)
        
        setFiles(prev => prev.map(f => 
          f.id === fileObj.id 
            ? { 
                ...f, 
                status: 'completed',
                convertedBlob,
                convertedInfo
              } 
            : f
        ))

        completed++
        setConversionProgress((completed / totalFiles) * 100)
      } catch (error) {
        console.error('转换失败:', error)
        setFiles(prev => prev.map(f => 
          f.id === fileObj.id 
            ? { ...f, status: 'error', error: error.message } 
            : f
        ))
        completed++
        setConversionProgress((completed / totalFiles) * 100)
      }
    }

    setIsConverting(false)
  }, [files, outputFormat, quality])

  const handleDownload = useCallback((fileId) => {
    const fileObj = files.find(f => f.id === fileId)
    if (!fileObj || !fileObj.convertedBlob) return

    const url = URL.createObjectURL(fileObj.convertedBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fileObj.file.name.split('.')[0]}.${outputFormat}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [files, outputFormat])

  const handleBatchDownload = useCallback(async () => {
    const completedFiles = files.filter(f => f.status === 'completed' && f.convertedBlob)
    if (completedFiles.length === 0) return

    // 使用 JSZip 打包下载（简化版，使用原生方法）
    if (completedFiles.length === 1) {
      handleDownload(completedFiles[0].id)
      return
    }

    // 多个文件逐个下载（实际项目中可以使用 JSZip）
    completedFiles.forEach((fileObj, index) => {
      setTimeout(() => {
        handleDownload(fileObj.id)
      }, index * 200)
    })
  }, [files, handleDownload])

  const selectedFile = files.length > 0 ? files[0] : null

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          <UploadArea 
            onFilesSelected={handleFilesSelected}
            isProcessing={isConverting}
          />
          
          {files.length > 0 && (
            <div className="content-area">
              <div className="preview-section">
                {selectedFile && (
                  <PreviewCard 
                    file={selectedFile}
                    outputFormat={outputFormat}
                  />
                )}
                
                <SettingsPanel
                  outputFormat={outputFormat}
                  quality={quality}
                  onFormatChange={setOutputFormat}
                  onQualityChange={setQuality}
                  onConvert={handleConvert}
                  onBatchDownload={handleBatchDownload}
                  isConverting={isConverting}
                  conversionProgress={conversionProgress}
                  hasCompletedFiles={files.some(f => f.status === 'completed')}
                />
              </div>

              {files.length > 1 && (
                <FileList
                  files={files}
                  onRemove={handleRemoveFile}
                  onDownload={handleDownload}
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
