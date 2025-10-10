/**
 * Types and interfaces for the upload feature
 */

/**
 * Represents the state of the upload store
 */
export interface UploadState {
  files: File[]
  uploading: boolean
  uploadProgress: number
  error: string | null
}

/**
 * Configuration constants for file upload
 */
export interface UploadConfig {
  maxFiles: number
  maxFileSize: number
  allowedTypes: string[]
}

/**
 * File validation result
 */
export interface FileValidationResult {
  valid: boolean
  error?: string
}

/**
 * Upload error types
 */
export enum UploadErrorType {
  INVALID_TYPE = 'INVALID_TYPE',
  FILE_TOO_LARGE = 'FILE_TOO_LARGE',
  TOO_MANY_FILES = 'TOO_MANY_FILES',
  UPLOAD_FAILED = 'UPLOAD_FAILED',
}

/**
 * Error messages for different validation failures
 */
export const ERROR_MESSAGES = {
  [UploadErrorType.INVALID_TYPE]:
    'Tipo de archivo no permitido. Solo se aceptan imágenes JPEG, PNG y WebP.',
  [UploadErrorType.FILE_TOO_LARGE]: 'El archivo excede el tamaño máximo permitido de 10MB.',
  [UploadErrorType.TOO_MANY_FILES]: 'Se ha alcanzado el límite máximo de 5 archivos.',
  [UploadErrorType.UPLOAD_FAILED]: 'Error al cargar los archivos. Por favor, intenta nuevamente.',
} as const
