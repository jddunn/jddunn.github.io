import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from '../styles/ImageModal.module.scss'

interface ImageModalProps {
  src: string
  alt: string
  isOpen: boolean
  onClose: () => void
}

const MIN_ZOOM = 1
const MAX_ZOOM = 5

// Full-screen lightbox: the picture is fitted to the viewport and centred.
// Closes on Escape, the close key, or a click/tap outside the picture.
// Zoom with the keys, ctrl+wheel or a double click; drag to pan when zoomed.
const ImageModal = ({ src, alt, isOpen, onClose }: ImageModalProps) => {
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const moved = useRef(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<Element | null>(null)

  const reset = useCallback(() => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement
    reset()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === '+' || e.key === '=') setZoom(z => Math.min(MAX_ZOOM, z + 0.5))
      if (e.key === '-') setZoom(z => Math.max(MIN_ZOOM, z - 0.5))
    }
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return
      e.preventDefault()
      setZoom(z => Math.min(Math.max(MIN_ZOOM, z * (e.deltaY > 0 ? 0.9 : 1.1)), MAX_ZOOM))
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('wheel', onWheel, { passive: false })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('wheel', onWheel)
      document.body.style.overflow = prevOverflow
      const opener = openerRef.current as HTMLElement | null
      opener?.focus?.()
    }
  }, [isOpen, onClose, reset])

  useEffect(() => {
    if (zoom === 1) setPosition({ x: 0, y: 0 })
  }, [zoom])

  const onPointerDown = (e: React.PointerEvent) => {
    moved.current = false
    if (zoom <= 1) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    moved.current = true
    setPosition({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y })
  }

  const onPointerUp = () => setIsDragging(false)

  // A click anywhere but the picture or a control closes the viewer.
  // The img box fills the stage (object-fit: contain), so a click on the letterbox
  // around the picture lands on the img: close unless it hit the drawn picture.
  const onStageClick = (e: React.MouseEvent) => {
    if (moved.current) return
    const target = e.target as HTMLElement
    if (target.closest('button, a')) return
    if (target.tagName !== 'IMG') return onClose()
    const img = target as HTMLImageElement
    if (!img.naturalWidth) return
    const box = img.getBoundingClientRect()
    const fit = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight)
    const w = img.naturalWidth * fit
    const h = img.naturalHeight * fit
    const left = box.left + (box.width - w) / 2
    const top = box.top + (box.height - h) / 2
    const inside = e.clientX >= left && e.clientX <= left + w && e.clientY >= top && e.clientY <= top + h
    if (!inside) onClose()
  }

  const toggleZoom = () => setZoom(z => (z > 1 ? 1 : 2))

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={alt || 'Image'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onStageClick}
        >
          <div className={styles.toolbar}>
            <div className={styles.zoomControls}>
              <button onClick={() => setZoom(z => Math.max(MIN_ZOOM, z - 0.5))} disabled={zoom <= MIN_ZOOM} aria-label="Zoom out">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 9h10v2H5z" /></svg>
              </button>
              <button onClick={reset} aria-label="Fit to screen" className={styles.zoomLabel}>
                {Math.round(zoom * 100)}%
              </button>
              <button onClick={() => setZoom(z => Math.min(MAX_ZOOM, z + 0.5))} disabled={zoom >= MAX_ZOOM} aria-label="Zoom in">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M9 5v4H5v2h4v4h2v-4h4V9h-4V5H9z" /></svg>
              </button>
              <a href={src} target="_blank" rel="noopener" aria-label="Open the original image in a new tab" className={styles.originalLink}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 3h7v7M10 14L21 3M21 14v7H3V3h7" /></svg>
              </a>
            </div>
            <button ref={closeRef} className={styles.closeButton} onClick={onClose} aria-label="Close image">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div
            className={styles.stage}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-out' }}
          >
            <img
              src={src}
              alt={alt}
              className={styles.image}
              onDoubleClick={toggleZoom}
              draggable={false}
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                transition: isDragging ? 'none' : 'transform 0.2s ease',
                cursor: zoom > 1 ? undefined : 'zoom-in',
                touchAction: zoom > 1 ? 'none' : 'pinch-zoom',
              }}
            />
          </div>

          {alt && <p className={styles.caption}>{alt}</p>}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Hook to use with markdown images
export const useImageModal = () => {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)

  const openModal = useCallback((src: string, alt: string) => {
    setModalImage({ src, alt })
  }, [])

  const closeModal = useCallback(() => {
    setModalImage(null)
  }, [])

  return {
    modalImage,
    openModal,
    closeModal,
    ImageModalComponent: (
      <ImageModal
        src={modalImage?.src || ''}
        alt={modalImage?.alt || ''}
        isOpen={!!modalImage}
        onClose={closeModal}
      />
    ),
  }
}

export default ImageModal
