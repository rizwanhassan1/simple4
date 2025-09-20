import Image from 'next/image'

export default function Contact() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="mb-6">Email us at: rizwanhassan335@gmail.com</p>
      <Image 
        src="/3.jpg" 
        alt="Contact Image" 
        width={400} 
        height={400} 
        className="mx-auto rounded shadow"
      />
    </div>
  )
}
