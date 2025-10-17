import Image from 'next/image'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Sidelink">
      <Image 
        src="/SIDELINK-favicon.ico" 
        alt="Sidelink" 
        width={32} 
        height={32}
        className="object-contain brightness-0"
        priority 
      />
      <span className="text-xl font-bold">
        <span style={{ color: '#f79b31' }}>Side</span>
        <span style={{ color: '#028dcd' }}>link</span>
      </span>
    </div>
  )
}
