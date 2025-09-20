import Image from 'next/image'

export default function About() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <p className="mb-6">We are a small company building websites with Next.js 15.</p>
      <Image 
        src="/2.jpg" 
        alt="About Image" 
        width={400} 
        height={400} 
        className="mx-auto rounded shadow"
      />
    </div>
  )
}
