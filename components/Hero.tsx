import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="bg-linear-to-r from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <Image
          height={100}
          width={100}
          src="https://res.cloudinary.com/drkquyjdt/image/upload/v1761150297/Blue_Yellow_Modern_Plumbing_Repair_Discount_Facebook_Ad_hrogw9.png"
          alt="Plumbing Discount Hero"
          className="mx-auto w-full max-w-2xl rounded-lg shadow-lg mb-8 object-cover"
        />
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
          Expert Plumbing Services
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Fast, Reliable, and Available 24/7
        </p>
        <div className="mt-8">
          <a
            href="#contact"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-blue-700"
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
