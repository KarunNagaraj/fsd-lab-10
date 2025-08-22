import Image from "next/image";

export default function GalleryPage() {
  return (
    <div className="bg-gradient-to-r from-blue-100 to-blue-300">
      <h2 className="text-2xl font-bold  mb-6 text-center">Gallery</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/car.jpg"
            alt="Car"
            width={400}
            height={300}
            className="w-full h-auto"
          />
        </div>
        <div className="shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/bike.jpg"
            alt="Bike"
            width={400}
            height={300}
            className="w-full h-auto"
          />
        </div>
        <div className="shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/city.jpg"
            alt="City"
            width={400}
            height={300}
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}
