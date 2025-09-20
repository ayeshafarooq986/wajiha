export default function Contact() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-purple-700 mb-6">Contact Us</h1>
        <p className="text-lg text-gray-700 leading-8">
          This is the contact page.  
          <br />
          📍 Address: 123 Main Street, lalian  
          <br />
          📞 Phone: +92 300 1234567  
          <br />
          📧 Email: info@example.com  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="Contact Illustration"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
