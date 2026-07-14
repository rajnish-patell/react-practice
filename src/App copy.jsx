import React, { Suspense, lazy } from 'react'
import { Routes, Route } from "react-router-dom";
import Header from './components/LazyLoadingPages/Header';

// Performance optimization: Lazy load the route components so they split into separate JS chunks
const Home = lazy(() => import("./components/LazyLoadingPages/Home"))
const About = lazy(() => import("./components/LazyLoadingPages/About"))
const Contact = lazy(() => import("./components/LazyLoadingPages/Contact"))

const App = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Header />
      
      <div className="mt-6 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
        <Suspense fallback={
          <div className="flex items-center gap-3 text-slate-400 text-sm py-8">
            <div className="w-5 h-5 border-2 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
            <span>Loading dynamic page content...</span>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  )
}

export default App