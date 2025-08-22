export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-300 flex flex-col items-center justify-center text-center">
      <h2 className="text-4xl font-bold mb-4 text-gray-900">Welcome to My WebApp</h2>
      <p className="text-lg text-gray-700 max-w-xl">
        This web application is built using <span className="font-semibold">Next.js</span> and 
        styled with <span className="font-semibold">Tailwind CSS</span>.  
        Use the navigation bar to explore different pages like the About section and Gallery.
      </p>
      
    </div>
  );
}
