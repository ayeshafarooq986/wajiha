export default function AboutPage() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="About Us"
          width={300}
          height={300}
          className="rounded-xl shadow-md"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-4xl font-semibold text-green-700 mb-6">About Us</h2>
        <p className="text-lg text-gray-700 leading-8">
          This is the about page.  
          Here we describe the purpose of the website and share more details.  
          Thanks to the layout, the header and footer remain consistent.  
        </p>
      </div>
    </div>
  );
}
