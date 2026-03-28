import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-9xl font-extrabold text-[#4F6EF7]">404</h1>
      <h2 className="text-3xl md:text-4xl font-bold mt-4 text-[#0F172A]">Page not found</h2>
      <p className="text-lg text-[#475569] mt-4 max-w-md">
        The page you're looking for doesn't exist. It might have been moved or deleted.
      </p>
      <Link 
        href="/"
        className="mt-8 bg-[#4F6EF7] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#3B5BF6] transition-all"
      >
        Go back home
      </Link>
    </main>
  )
}
