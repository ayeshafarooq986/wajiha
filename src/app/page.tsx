export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-bold text-blue-700 mb-6">Welcome Home</h1>
        <p className="text-lg text-gray-700 leading-8">
          This is the homepage of our website.  
          The layout applies a common header and footer automatically.  
          You can explore other pages like About and Contact from the menu.  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/imge.jpg"
          alt="Home Illustration"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
