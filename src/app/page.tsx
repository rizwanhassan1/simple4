import Image from 'next/image'

export default function Home() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4 text-blue-500">Welcome to Our Website Hi, I Am Rizwan Hassan</h2>
      <p className="mb-6">This is a simple Next.js 15 website using Tailwind CSS.</p>
      <Image 
        src="/1.jpg" 
        alt="Home Image" 
        width={400} 
        height={400} 
        className="mx-auto rounded shadow"
      />
    </div>
  )
}
