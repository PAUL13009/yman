export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 animate-pulse">
          Le site web est en construction
        </h1>
        <div className="mt-8 flex justify-center">
          <div className="w-16 h-16 border-4 border-gray-800 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </main>
  )
}
