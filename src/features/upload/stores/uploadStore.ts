import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { FileValidationResult } from '../types'
import { UploadErrorType, ERROR_MESSAGES } from '../types'

/**
 * Upload store for managing file upload state and operations
 * Handles image file selection, validation, and upload progress tracking
 */
export const useUploadStore = defineStore('upload', () => {
  // ========== CONSTANTS ==========
  /**
   * Maximum number of files that can be uploaded
   */
  const MAX_FILES = 5

  /**
   * Maximum file size in bytes (10MB)
   */
  const MAX_FILE_SIZE = 10 * 1024 * 1024

  /**
   * Allowed MIME types for upload
   */
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

  // ========== STATE ==========
  /**
   * Array of selected files for upload
   */
  const files = ref<File[]>([])

  /**
   * Indicates if an upload is currently in progress
   */
  const uploading = ref<boolean>(false)

  /**
   * Upload progress percentage (0-100)
   */
  const uploadProgress = ref<number>(0)

  /**
   * Error message if validation or upload fails
   */
  const error = ref<string | null>(null)

  // ========== GETTERS ==========
  /**
   * Checks if there are files selected
   */
  const hasFiles = computed(() => files.value.length > 0)

  /**
   * Checks if upload can be initiated
   */
  const canUpload = computed(() => files.value.length > 0 && !uploading.value && !error.value)

  /**
   * Calculates total size of all selected files in bytes
   */
  const totalSize = computed(() => files.value.reduce((sum, file) => sum + file.size, 0))

  /**
   * Returns the count of selected files
   */
  const filesCount = computed(() => files.value.length)

  // ========== PRIVATE VALIDATION METHODS ==========
  /**
   * Validates if file type is allowed
   * @private
   */
  const isValidFileType = (file: File): boolean => {
    return ALLOWED_TYPES.includes(file.type)
  }

  /**
   * Validates if file size is within limit
   * @private
   */
  const isValidFileSize = (file: File): boolean => {
    return file.size <= MAX_FILE_SIZE
  }

  /**
   * Checks if more files can be added
   * @private
   */
  const canAddMoreFiles = (additionalCount: number = 1): boolean => {
    return files.value.length + additionalCount <= MAX_FILES
  }

  /**
   * Validates a single file
   * @private
   */
  const validateFile = (file: File): FileValidationResult => {
    if (!isValidFileType(file)) {
      return {
        valid: false,
        error: ERROR_MESSAGES[UploadErrorType.INVALID_TYPE],
      }
    }

    if (!isValidFileSize(file)) {
      return {
        valid: false,
        error: ERROR_MESSAGES[UploadErrorType.FILE_TOO_LARGE],
      }
    }

    return { valid: true }
  }

  // ========== ACTIONS ==========
  /**
   * Adds new files to the upload queue after validation
   * @param newFiles - Files to add (FileList or File array)
   * @returns true if all files were added successfully, false otherwise
   */
  const addFiles = (newFiles: FileList | File[]): boolean => {
    // Clear any existing error
    error.value = null

    // Convert FileList to array for easier manipulation
    const filesToAdd = Array.from(newFiles)

    // Check if adding these files would exceed the limit
    if (!canAddMoreFiles(filesToAdd.length)) {
      error.value = ERROR_MESSAGES[UploadErrorType.TOO_MANY_FILES]
      return false
    }

    // Validate each file
    const validFiles: File[] = []
    for (const file of filesToAdd) {
      const validation = validateFile(file)
      if (!validation.valid) {
        error.value = validation.error || 'Error de validación'
        return false
      }
      validFiles.push(file)
    }

    // Add all valid files
    files.value = [...files.value, ...validFiles]
    return true
  }

  /**
   * Removes a file from the upload queue by index
   * @param index - Index of the file to remove
   */
  const removeFile = (index: number): void => {
    if (index >= 0 && index < files.value.length) {
      files.value = files.value.filter((_, i) => i !== index)
      // Clear error when removing files
      if (error.value) {
        error.value = null
      }
    }
  }

  /**
   * Clears all selected files
   */
  const clearFiles = (): void => {
    files.value = []
    error.value = null
  }

  /**
   * Clears the error message
   */
  const clearError = (): void => {
    error.value = null
  }

  /**
   * Updates the upload progress
   * @param progress - Progress percentage (0-100)
   */
  const setUploadProgress = (progress: number): void => {
    uploadProgress.value = Math.min(100, Math.max(0, progress))
  }

  /**
   * Marks the start of an upload operation
   */
  const startUpload = (): void => {
    uploading.value = true
    uploadProgress.value = 0
    error.value = null
  }

  /**
   * Marks the successful completion of an upload
   */
  const finishUpload = (): void => {
    uploading.value = false
    uploadProgress.value = 100
  }

  /**
   * Cancels the current upload operation
   */
  const cancelUpload = (): void => {
    uploading.value = false
    uploadProgress.value = 0
  }

  /**
   * Resets the entire store to initial state
   */
  const reset = (): void => {
    files.value = []
    uploading.value = false
    uploadProgress.value = 0
    error.value = null
  }

  // ========== EXPOSE PUBLIC API ==========
  return {
    // State (sin readonly para que storeToRefs funcione correctamente)
    files,
    uploading,
    uploadProgress,
    error,

    // Constants
    maxFiles: MAX_FILES,
    maxFileSize: MAX_FILE_SIZE,
    allowedTypes: ALLOWED_TYPES,

    // Getters
    hasFiles,
    canUpload,
    totalSize,
    filesCount,

    // Actions
    addFiles,
    removeFile,
    clearFiles,
    clearError,
    setUploadProgress,
    startUpload,
    finishUpload,
    cancelUpload,
    reset,
  }
})
