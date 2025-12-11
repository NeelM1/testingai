export const scrollSections = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'What Is SENTRY' },
  { id: 'diagram', label: 'System Diagram' },
  { id: 'usecases', label: 'Use Cases' },
  { id: 'contact', label: 'Footer' },
]

export const calculateBulletProgress = (scrollY: number, scrollHeight: number) => {
  const maxScroll = scrollHeight - window.innerHeight
  return scrollY / maxScroll
}

export const calculateBulletPosition = (scrollProgress: number, windowWidth: number) => {
  const xPosition = scrollProgress * windowWidth
  const yPosition = scrollProgress * 200
  const rotation = scrollProgress * 360
  return { x: xPosition, y: yPosition, rotation }
}
