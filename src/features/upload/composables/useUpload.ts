/**
 * Composable for handling file upload interactions with drag & drop support
 * Encapsulates all upload store logic and provides a clean interface for components
 */

import { storeToRefs } from 'pinia'
import { useUploadStore } from '../stores/uploadStore'

export function useUpload() {
  const store = useUploadStore()

  // ========== 1. ESTADO REACTIVO (desde store) ==========
  // Usar storeToRefs para mantener reactividad
  const { files, uploading, uploadProgress, error, hasFiles, canUpload, totalSize, filesCount } =
    storeToRefs(store)

  // ========== 2. FILE HANDLING ==========
  /**
   * Handles file selection from input or drag & drop
   * @param fileList - Files to add (FileList or File array)
   * @returns true if files were added successfully, false otherwise
   */
  const handleFilesSelected = (fileList: FileList | File[]): boolean => {
    // Convertir FileList a Array si es necesario
    const filesToAdd = fileList instanceof FileList ? Array.from(fileList) : fileList

    // Llamar store.addFiles() y retornar resultado
    return store.addFiles(filesToAdd)
  }

  /**
   * Removes a file from the upload queue
   * @param index - Index of the file to remove
   */
  const handleFileRemove = (index: number): void => {
    store.removeFile(index)
  }

  /**
   * Clears all selected files
   */
  const handleClearAll = (): void => {
    store.clearFiles()
  }

  // ========== 3. DRAG & DROP HANDLERS ==========
  /**
   * Handles drag over event for visual feedback
   * @param event - DragEvent from the browser
   */
  const onDragOver = (event: DragEvent): void => {
    // Prevenir comportamiento default del browser
    event.preventDefault()
    event.stopPropagation()

    // Establecer el efecto de drop permitido
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy'
    }

    // El componente que use este composable puede agregar clases visuales
    // basándose en el estado del drag
  }

  /**
   * Handles drag leave event to remove visual feedback
   * @param event - DragEvent from the browser
   */
  const onDragLeave = (event: DragEvent): void => {
    // Prevenir comportamiento default
    event.preventDefault()
    event.stopPropagation()

    // El componente puede remover clases visuales aquí
  }

  /**
   * Handles file drop event
   * @param event - DragEvent containing dropped files
   * @returns true if files were added successfully, false otherwise
   */
  const onDrop = (event: DragEvent): boolean => {
    // Prevenir default para evitar que el browser abra el archivo
    event.preventDefault()
    event.stopPropagation()

    // Obtener files de dataTransfer
    const droppedFiles = event.dataTransfer?.files

    if (droppedFiles && droppedFiles.length > 0) {
      // Llamar handleFilesSelected con los files
      return handleFilesSelected(droppedFiles)
    }

    return false
  }

  // ========== 4. FORMAT HELPERS ==========
  /**
   * Formats file size from bytes to human-readable format
   * @param bytes - Size in bytes
   * @returns Formatted string (e.g., "1.5 MB", "256 KB")
   */
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'

    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))

    // Usar 2 decimales para mejor legibilidad
    const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(2))

    return `${formattedSize} ${sizes[i]}`
  }

  /**
   * Gets the total size of all files formatted for display
   * @returns Formatted total size string
   */
  const getTotalSizeFormatted = (): string => {
    return formatFileSize(totalSize.value)
  }

  // ========== 5. VALIDATION HELPERS ==========
  /**
   * Gets a user-friendly error message
   * @returns Error message or null if no error
   */
  const getErrorMessage = (): string | null => {
    // Return error con mensaje user-friendly
    if (error.value) {
      // El mensaje ya viene formateado desde el store
      // pero podríamos agregar contexto adicional si es necesario
      return error.value
    }
    return null
  }

  // ========== RETURN PUBLIC API ==========
  return {
    // Estado (refs desde storeToRefs - sin readonly para mantener reactividad completa)
    files,
    uploading,
    uploadProgress,
    error,
    hasFiles,
    canUpload,
    filesCount,

    // Actions
    handleFilesSelected,
    handleFileRemove,
    handleClearAll,
    clearError: store.clearError,

    // Drag & drop
    onDragOver,
    onDragLeave,
    onDrop,

    // Helpers
    formatFileSize,
    getTotalSizeFormatted,
    getErrorMessage,

    // Direct store actions (para casos avanzados)
    startUpload: store.startUpload,
    finishUpload: store.finishUpload,
    setUploadProgress: store.setUploadProgress,
    cancelUpload: store.cancelUpload,

    // Constants from store (útiles para validación en UI)
    maxFiles: store.maxFiles,
    maxFileSize: store.maxFileSize,
    allowedTypes: store.allowedTypes,
  }
}
