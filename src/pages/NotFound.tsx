import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-100">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page could not be found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you are looking for may have moved. Head back to the LBS CII home page.</p>
      <Link to="/" className="btn-dark mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
      </Link>
    </section>
  )
}
