import Image from 'next/image'

// The official NVIDIA Inception member badge, exactly as supplied through the
// member portal (see docs/brand/nvidia-inception-membership.md). It is never
// recoloured, cropped, redrawn or given effects: the neutral plate around it
// only provides the required clear space and contrast on dark surfaces.
export const INCEPTION_URL = 'https://www.nvidia.com/en-us/startups/'
const SRC = '/assets/brand/nvidia-inception/nvidia-inception-program-badge-rgb-for-screen.svg'

export default function InceptionBadge({ decorative = false }: { decorative?: boolean }) {
  return (
    <span className="inception-badge">
      <Image src={SRC} width={500} height={216} alt={decorative ? '' : 'NVIDIA Inception member badge'} />
    </span>
  )
}
