import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUploadStore } from '../uploadStore'

describe('uploadStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const store = useUploadStore()

      expect(store.files).toEqual([])
      expect(store.uploading).toBe(false)
      expect(store.uploadProgress).toBe(0)
      expect(store.error).toBe(null)
      expect(store.maxFiles).toBe(5)
      expect(store.maxFileSize).toBe(10 * 1024 * 1024)
      expect(store.allowedTypes).toEqual(['image/jpeg', 'image/png', 'image/webp'])
    })
  })

  describe('Getters', () => {
    it('should compute hasFiles correctly', () => {
      const store = useUploadStore()

      expect(store.hasFiles).toBe(false)

      const mockFile = new File(['content'], 'test.jpg', { type: 'image/jpeg' })
      store.addFiles([mockFile])

      expect(store.hasFiles).toBe(true)
    })

    it('should compute canUpload correctly', () => {
      const store = useUploadStore()
      const mockFile = new File(['content'], 'test.jpg', { type: 'image/jpeg' })

      // No files
      expect(store.canUpload).toBe(false)

      // With files
      store.addFiles([mockFile])
      expect(store.canUpload).toBe(true)

      // When uploading
      store.startUpload()
      expect(store.canUpload).toBe(false)
    })

    it('should compute totalSize correctly', () => {
      const store = useUploadStore()

      const file1 = new File(['12345'], 'test1.jpg', { type: 'image/jpeg' })
      const file2 = new File(['1234567890'], 'test2.jpg', { type: 'image/jpeg' })

      expect(store.totalSize).toBe(0)

      store.addFiles([file1, file2])
      expect(store.totalSize).toBe(15) // 5 + 10 bytes
    })

    it('should compute filesCount correctly', () => {
      const store = useUploadStore()

      expect(store.filesCount).toBe(0)

      const file1 = new File(['content'], 'test1.jpg', { type: 'image/jpeg' })
      const file2 = new File(['content'], 'test2.jpg', { type: 'image/jpeg' })

      store.addFiles([file1, file2])
      expect(store.filesCount).toBe(2)
    })
  })

  describe('File Validation', () => {
    it('should reject invalid file types', () => {
      const store = useUploadStore()
      const invalidFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })

      const result = store.addFiles([invalidFile])

      expect(result).toBe(false)
      expect(store.error).toContain('Solo se aceptan imágenes')
      expect(store.files).toEqual([])
    })

    it('should reject files that are too large', () => {
      const store = useUploadStore()
      const largeContent = new Array(11 * 1024 * 1024).fill('a').join('') // 11MB
      const largeFile = new File([largeContent], 'large.jpg', { type: 'image/jpeg' })

      const result = store.addFiles([largeFile])

      expect(result).toBe(false)
      expect(store.error).toContain('excede el tamaño máximo')
      expect(store.files).toEqual([])
    })

    it('should reject when exceeding max files limit', () => {
      const store = useUploadStore()

      // Add 5 files (max limit)
      const files = Array.from(
        { length: 5 },
        (_, i) => new File(['content'], `test${i}.jpg`, { type: 'image/jpeg' }),
      )
      store.addFiles(files)

      // Try to add one more
      const extraFile = new File(['content'], 'extra.jpg', { type: 'image/jpeg' })
      const result = store.addFiles([extraFile])

      expect(result).toBe(false)
      expect(store.error).toContain('límite máximo de 5 archivos')
      expect(store.filesCount).toBe(5)
    })

    it('should accept valid files', () => {
      const store = useUploadStore()

      const validFiles = [
        new File(['content'], 'test1.jpg', { type: 'image/jpeg' }),
        new File(['content'], 'test2.png', { type: 'image/png' }),
        new File(['content'], 'test3.webp', { type: 'image/webp' }),
      ]

      const result = store.addFiles(validFiles)

      expect(result).toBe(true)
      expect(store.error).toBe(null)
      expect(store.filesCount).toBe(3)
    })
  })

  describe('Actions', () => {
    it('should remove file by index', () => {
      const store = useUploadStore()

      const files = [
        new File(['1'], 'test1.jpg', { type: 'image/jpeg' }),
        new File(['2'], 'test2.jpg', { type: 'image/jpeg' }),
        new File(['3'], 'test3.jpg', { type: 'image/jpeg' }),
      ]
      store.addFiles(files)

      store.removeFile(1)

      expect(store.filesCount).toBe(2)
      expect(store.files[0].name).toBe('test1.jpg')
      expect(store.files[1].name).toBe('test3.jpg')
    })

    it('should clear all files', () => {
      const store = useUploadStore()

      const files = [
        new File(['1'], 'test1.jpg', { type: 'image/jpeg' }),
        new File(['2'], 'test2.jpg', { type: 'image/jpeg' }),
      ]
      store.addFiles(files)

      store.clearFiles()

      expect(store.filesCount).toBe(0)
      expect(store.error).toBe(null)
    })

    it('should clear error', () => {
      const store = useUploadStore()
      const invalidFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })

      store.addFiles([invalidFile])
      expect(store.error).not.toBe(null)

      store.clearError()
      expect(store.error).toBe(null)
    })

    it('should handle upload progress', () => {
      const store = useUploadStore()

      store.setUploadProgress(50)
      expect(store.uploadProgress).toBe(50)

      // Should clamp to 0-100
      store.setUploadProgress(150)
      expect(store.uploadProgress).toBe(100)

      store.setUploadProgress(-10)
      expect(store.uploadProgress).toBe(0)
    })

    it('should handle upload lifecycle', () => {
      const store = useUploadStore()

      // Start upload
      store.startUpload()
      expect(store.uploading).toBe(true)
      expect(store.uploadProgress).toBe(0)

      // Update progress
      store.setUploadProgress(50)
      expect(store.uploadProgress).toBe(50)

      // Finish upload
      store.finishUpload()
      expect(store.uploading).toBe(false)
      expect(store.uploadProgress).toBe(100)
    })

    it('should cancel upload', () => {
      const store = useUploadStore()

      store.startUpload()
      store.setUploadProgress(50)

      store.cancelUpload()

      expect(store.uploading).toBe(false)
      expect(store.uploadProgress).toBe(0)
    })

    it('should reset entire store', () => {
      const store = useUploadStore()

      // Set up some state
      const file = new File(['content'], 'test.jpg', { type: 'image/jpeg' })
      store.addFiles([file])
      store.startUpload()
      store.setUploadProgress(50)

      // Reset
      store.reset()

      expect(store.files).toEqual([])
      expect(store.uploading).toBe(false)
      expect(store.uploadProgress).toBe(0)
      expect(store.error).toBe(null)
    })
  })
})
