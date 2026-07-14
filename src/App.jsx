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
          <div>
            <h1>Loading...</h1>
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