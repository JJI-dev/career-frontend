/*
  메인 — 비주얼(쥐 사진) → Intro가 위로 덮으며 등장 → Capabilities → Work → Blog → Contact
  섹션별 코드: components/home/HomeHero.tsx · HomeSections.tsx, 스타일: components/home/home.css
*/
import HomeHero from './components/home/HomeHero'
import { HomeIntro, HomeCapabilities, HomeWorks, HomeBlog, HomeContact } from './components/home/HomeSections'
import { projects } from './work/data/projects-content'
import { getAllArticles } from './blog/data/articles-content'
import './components/home/home.css'

export default function HomePage() {
  return (
    <div className="hm">
      {/* 비주얼은 화면에 고정된 채, 아래 흰 화면(Intro)이 위로 올라와 덮음 */}
      <div className="hm-stage">
        <HomeHero />
        <div className="hm-cover">
          <HomeIntro />
          <HomeCapabilities />
        </div>
      </div>
      <HomeWorks projects={projects} />
      <HomeBlog articles={getAllArticles()} />
      <HomeContact />
    </div>
  )
}
