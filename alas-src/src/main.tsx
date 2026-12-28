import React from 'react'
import { createRoot } from 'react-dom/client'
import SakhaThreeScene from './SakhaThreeScene'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <main className="site is-embed">
    <div className="alasMap" role="application" aria-label="Поляна Среднего мира — Ньургун Боотур" tabIndex={0}>
      <SakhaThreeScene lang="ru" theme="light" />
    </div>
  </main>,
)
