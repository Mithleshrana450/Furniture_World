import { lazy, Suspense } from 'react'
import './pages/Category.css'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
import { Meta } from '@/components/Meta'

// Routes are code-split so the first paint carries only the landing page.
const NotFound = lazy(() => import('@/pages/NotFound'))
const Category = lazy(() => import('@/pages/Category'))

/* No shell is decided here, and no landmark either: whether this site has a
   header, a nav or a footer is the first turn's decision, and the page owns its
   own `main` — one wrapped around every route would be a second one. */
export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route index element={<><Meta title="Furniture Worlds | Considered furniture for your home" description="Explore furniture for living, dining, bedrooms and more at Furniture Worlds in Giridih, Jharkhand." /><Home /></>} />
        <Route path="/living-room" element={<><Meta title="Living Room Furniture | Furniture Worlds" description="Explore living room furniture and discuss the right pieces for your home with Furniture Worlds in Giridih." /><Category /></>} />
        <Route path="/sofas" element={<><Meta title="Sofas | Furniture Worlds" description="Discover sofa styles at Furniture Worlds and enquire with our Giridih showroom team." /><Category /></>} />
        <Route path="/bedroom" element={<><Meta title="Bedroom Furniture | Furniture Worlds" description="Explore bedroom furniture at Furniture Worlds, including beds and wardrobes." /><Category /></>} />
        <Route path="/beds" element={<><Meta title="Beds | Furniture Worlds" description="Find a bed for your bedroom and ask Furniture Worlds about available details." /><Category /></>} />
        <Route path="/wardrobes" element={<><Meta title="Wardrobes | Furniture Worlds" description="Explore wardrobe furniture and discuss your requirements with our team." /><Category /></>} />
        <Route path="/dining-room" element={<><Meta title="Dining Room Furniture | Furniture Worlds" description="Explore dining room furniture at Furniture Worlds in Giridih, Jharkhand." /><Category /></>} />
        <Route path="/dining-tables" element={<><Meta title="Dining Tables | Furniture Worlds" description="Discover dining table styles and enquire with Furniture Worlds." /><Category /></>} />
        <Route path="/dining-chairs" element={<><Meta title="Dining Chairs | Furniture Worlds" description="Explore dining chairs at Furniture Worlds in Giridih." /><Category /></>} />
        <Route path="/office-furniture" element={<><Meta title="Office Furniture | Furniture Worlds" description="Explore office furniture for your workspace at Furniture Worlds." /><Category /></>} />
        <Route path="/luxury-furniture" element={<><Meta title="Luxury Furniture | Furniture Worlds" description="Explore considered furniture and enquire with the Furniture Worlds showroom." /><Category /></>} />
        <Route path="/custom-furniture" element={<><Meta title="Custom Furniture Enquiries | Furniture Worlds" description="Discuss furniture dimensions, materials and finishes with Furniture Worlds." /><Category /></>} />
        <Route path="*" element={<><Meta title="Not found" description="This page does not exist." /><NotFound /></>} />
      </Routes>
    </Suspense>
  )
}
