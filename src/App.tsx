import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import Contact from './pages/Contact'
import { About, Accreditation, Identity, Healthcare, HumanCapital, Media, Partners, Qualifications, RegionalStrategies, Resources } from './pages/Content'

export default function App() {
  return (
    <MotionConfig reducedMotion="user"><BrowserRouter><Routes><Route element={<Layout />}>
      <Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="qualifications" element={<Qualifications />} />
      <Route path="healthcare" element={<Healthcare />} /><Route path="accreditation" element={<Accreditation />} /><Route path="partners" element={<Partners />} />
      <Route path="human-capital" element={<HumanCapital />} /><Route path="media" element={<Media />} /><Route path="resources" element={<Resources />} />
      <Route path="regional-strategies" element={<RegionalStrategies />} /><Route path="vision" element={<Identity />} /><Route path="contact" element={<Contact />} /><Route path="*" element={<Navigate to="/" replace />} />
    </Route></Routes></BrowserRouter></MotionConfig>
  )
}