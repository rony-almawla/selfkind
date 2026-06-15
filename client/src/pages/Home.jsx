import { Hero } from '../components/sections/Hero'
import { Pillars } from '../components/sections/Pillars'
import { Journal } from '../components/sections/Journal'
import { Subscribe } from '../components/sections/Subscribe'
import { Contact } from '../components/sections/Contact'
import { useSEO } from '../hooks/useSEO'

export default function Home() {
  useSEO({ path: '/' }) // uses brand defaults
  return (
    <>
      <Hero />
      <Pillars />
      <Journal />
      <Subscribe />
      <Contact />
    </>
  )
}
