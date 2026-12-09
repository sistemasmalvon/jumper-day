import { DEPARTMENTS, getDepartmentById } from './departments.js'
import { iconHtml } from './icons.js'

const STORAGE_KEY = 'rrhh-pilar:departmentId'

const viewList = document.getElementById('view-list')
const viewDetail = document.getElementById('view-detail')
const gridEl = document.getElementById('dept-grid')
const btnBack = document.getElementById('btn-back')

const detailBar = document.getElementById('detail-bar')
const detailImage = document.getElementById('detail-image')
const detailBody = document.getElementById('detail-body')
const btnImageExpand = document.getElementById('btn-image-expand')
const imageLightbox = document.getElementById('image-lightbox')
const lightboxImage = document.getElementById('lightbox-image')
const btnLightboxClose = document.getElementById('btn-lightbox-close')

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function titled(text, icon) {
  return `${icon ? iconHtml(icon) : ''}<span>${escapeHtml(text)}</span>`
}

function renderListItems(items, defaultIcon = 'check') {
  return (items || [])
    .map((item) => {
      const text = typeof item === 'string' ? item : item.text || item.label || ''
      const icon = typeof item === 'string' ? defaultIcon : item.icon || defaultIcon
      return `<li class="dept-li">${iconHtml(icon)}<span>${escapeHtml(text)}</span></li>`
    })
    .join('')
}

function pathToDeptId(pathname = window.location.pathname) {
  const segment = pathname.replace(/\/+$/, '').split('/').filter(Boolean)[0] || ''
  return segment.toLowerCase()
}

function deptPath(id) {
  return `/${id}`
}

function renderDeptContent(content) {
  if (!content) return '<p class="dept-p">Contenido en preparación.</p>'

  const intro = (content.intro || [])
    .map((p) => `<p class="dept-p">${escapeHtml(p)}</p>`)
    .join('')

  const masters = content.masters
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.masters.title)}</h2>
        ${content.masters.lead ? `<p class="dept-p">${escapeHtml(content.masters.lead)}</p>` : ''}
      </section>
    `
    : ''

  const assortmentLead = content.assortmentLead
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.assortmentLead.title)}</h2>
      </section>
    `
    : ''

  const roles = (content.roles || [])
    .map((role) => {
      const items = renderListItems(role.items, role.listIcon || content.listIcon || 'check')
      return `
        <section class="dept-role">
          <h2 class="dept-role-title">${titled(role.title, role.icon)}</h2>
          ${role.nickname ? `<p class="dept-role-nick">${escapeHtml(role.nickname)}</p>` : ''}
          ${role.lead ? `<p class="dept-p">${escapeHtml(role.lead)}</p>` : ''}
          ${items ? `<ul class="dept-list">${items}</ul>` : ''}
        </section>
      `
    })
    .join('')

  const secret = content.secret
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.secret.title)}</h2>
        ${(content.secret.paragraphs || [])
          .map((p) => `<p class="dept-p">${escapeHtml(p)}</p>`)
          .join('')}
      </section>
    `
    : ''

  const specialty = content.specialty
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.specialty.title)}</h2>
        <ul class="dept-list">${renderListItems(content.specialty.items, content.specialty.itemIcon || 'dumpling')}</ul>
      </section>
    `
    : ''

  const international = content.international
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.international.title)}</h2>
        ${(content.international.paragraphs || [])
          .map((p) => `<p class="dept-p">${escapeHtml(p)}</p>`)
          .join('')}
        ${
          content.international.items?.length
            ? `<ul class="dept-list">${renderListItems(
                content.international.items,
                content.international.itemIcon || content.listIcon || 'check',
              )}</ul>`
            : ''
        }
      </section>
    `
    : ''

  const curations = content.curations
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.curations.title)}</h2>
        ${(content.curations.items || [])
          .map(
            (item) => `
              <div class="dept-subcard">
                <h3 class="dept-subcard-title">${titled(item.title, item.icon)}</h3>
                <p class="dept-p">${escapeHtml(item.text)}</p>
              </div>
            `,
          )
          .join('')}
      </section>
    `
    : ''

  const tasting = content.tasting
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.tasting.title)}</h2>
        <ul class="dept-curiosities">${renderListItems(
          content.tasting.items,
          content.tasting.itemIcon || null,
        )}</ul>
      </section>
    `
    : ''

  const coupage = content.coupage
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.coupage.title)}</h2>
        ${(content.coupage.items || [])
          .map(
            (item) => `
              <div class="dept-subcard">
                <h3 class="dept-subcard-title">${titled(item.title, item.icon || 'grapes')}</h3>
                <p class="dept-p">${escapeHtml(item.text)}</p>
              </div>
            `,
          )
          .join('')}
      </section>
    `
    : ''

  const aging = content.aging
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.aging.title)}</h2>
        ${content.aging.lead ? `<p class="dept-p">${escapeHtml(content.aging.lead)}</p>` : ''}
        <ul class="dept-list">${renderListItems(
          content.aging.items,
          content.aging.itemIcon || content.listIcon || 'check',
        )}</ul>
      </section>
    `
    : ''

  const production = content.production
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.production.title)}</h2>
        ${(content.production.paragraphs || [])
          .map((p) => `<p class="dept-p">${escapeHtml(p)}</p>`)
          .join('')}
      </section>
    `
    : ''

  const blend = content.blend
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.blend.title)}</h2>
        ${content.blend.lead ? `<p class="dept-p">${escapeHtml(content.blend.lead)}</p>` : ''}
        <ul class="dept-list">${renderListItems(content.blend.items, content.blend.itemIcon || 'check')}</ul>
      </section>
    `
    : ''

  const future = content.future
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.future.title)}</h2>
        ${content.future.lead ? `<p class="dept-p">${escapeHtml(content.future.lead)}</p>` : ''}
        ${
          content.future.items?.length
            ? `<ul class="dept-list">${renderListItems(
                content.future.items,
                content.future.itemIcon || 'grapes',
              )}</ul>`
            : ''
        }
        ${(content.future.paragraphs || [])
          .map((p) => `<p class="dept-p">${escapeHtml(p)}</p>`)
          .join('')}
      </section>
    `
    : ''

  const pairing = content.pairing
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.pairing.title)}</h2>
        ${content.pairing.lead ? `<p class="dept-p">${escapeHtml(content.pairing.lead)}</p>` : ''}
        <ul class="dept-list">${renderListItems(
          content.pairing.items,
          content.pairing.itemIcon || content.listIcon || 'check',
        )}</ul>
      </section>
    `
    : ''

  const ingredients = content.ingredients
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.ingredients.title)}</h2>
        <ul class="dept-list">${renderListItems(
          content.ingredients.items,
          content.ingredients.itemIcon || content.listIcon || 'check',
        )}</ul>
      </section>
    `
    : ''

  const formula = content.formula
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.formula.title)}</h2>
        ${content.formula.lead ? `<p class="dept-p">${escapeHtml(content.formula.lead)}</p>` : ''}
        <ul class="dept-list">${renderListItems(
          content.formula.items,
          content.formula.itemIcon || 'sparkles',
        )}</ul>
      </section>
    `
    : ''

  const usage = content.usage
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.usage.title)}</h2>
        ${(content.usage.steps || [])
          .map((step) => `<p class="dept-p">${escapeHtml(step)}</p>`)
          .join('')}
        ${
          content.usage.highlight
            ? `<p class="dept-highlight">${escapeHtml(content.usage.highlight)}</p>`
            : ''
        }
      </section>
    `
    : ''

  const compatibility = content.compatibility
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.compatibility.title)}</h2>
        <ul class="dept-list">${renderListItems(
          content.compatibility.items,
          content.compatibility.itemIcon || content.listIcon || 'check',
        )}</ul>
      </section>
    `
    : ''

  const nutrition = content.nutrition
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.nutrition.title)}</h2>
        ${content.nutrition.lead ? `<p class="dept-p">${escapeHtml(content.nutrition.lead)}</p>` : ''}
        <ul class="dept-curiosities">${renderListItems(content.nutrition.items, null)}</ul>
      </section>
    `
    : ''

  const warnings = content.warnings
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.warnings.title)}</h2>
        ${content.warnings.lead ? `<p class="dept-p">${escapeHtml(content.warnings.lead)}</p>` : ''}
        <ul class="dept-curiosities">${renderListItems(content.warnings.items, null)}</ul>
      </section>
    `
    : ''

  const faq = content.faq
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.faq.title)}</h2>
        ${(content.faq.items || [])
          .map(
            (item) => `
              <div class="dept-subcard">
                <h3 class="dept-subcard-title">${escapeHtml(item.q)}</h3>
                <p class="dept-p">${escapeHtml(item.a)}</p>
              </div>
            `,
          )
          .join('')}
      </section>
    `
    : ''

  const certifications = content.certifications
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.certifications.title)}</h2>
        <ul class="dept-list">${renderListItems(
          content.certifications.items,
          content.certifications.itemIcon || 'star',
        )}</ul>
      </section>
    `
    : ''

  const tastingNotes = content.tastingNotes
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.tastingNotes.title)}</h2>
        ${(content.tastingNotes.items || [])
          .map(
            (item) => `
              <div class="dept-subcard">
                <h3 class="dept-subcard-title">${titled(item.label, item.icon)}</h3>
                <p class="dept-p">${escapeHtml(item.text)}</p>
              </div>
            `,
          )
          .join('')}
      </section>
    `
    : ''

  const quality = content.quality
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.quality.title)}</h2>
        ${
          content.quality.items?.length
            ? `<ul class="dept-list">${renderListItems(
                content.quality.items,
                content.quality.itemIcon || 'star',
              )}</ul>`
            : ''
        }
        ${
          content.quality.text
            ? `<p class="dept-prize">${content.quality.icon ? iconHtml(content.quality.icon) : ''}<span>${escapeHtml(content.quality.text)}</span></p>`
            : ''
        }
      </section>
    `
    : ''

  const prize = content.prize
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.prize.title)}</h2>
        <p class="dept-prize">${content.prize.icon ? iconHtml(content.prize.icon) : ''}<span>${escapeHtml(content.prize.text)}</span></p>
      </section>
    `
    : ''

  const curiosities = content.curiosities
    ? `
      <section class="dept-block">
        <h2 class="dept-section-title">${escapeHtml(content.curiosities.title)}</h2>
        <ul class="dept-curiosities">${renderListItems(content.curiosities.items, null)}</ul>
      </section>
    `
    : ''

  const closingIcons = (content.closing?.icons || [])
    .map((name) => iconHtml(name))
    .join('')

  const closing = content.closing
    ? `
      <section class="dept-block dept-closing">
        <h2 class="dept-section-title">${titled(content.closing.title, content.closing.icon)}</h2>
        ${(content.closing.paragraphs || [])
          .map((p) => `<p class="dept-p">${escapeHtml(p)}</p>`)
          .join('')}
        ${
          content.closing.signoff
            ? `<p class="dept-signoff">${closingIcons}<span>${escapeHtml(content.closing.signoff)}</span></p>`
            : ''
        }
        ${
          content.closing.highlight
            ? `<p class="dept-highlight">${escapeHtml(content.closing.highlight)}</p>`
            : ''
        }
        ${
          content.closing.note
            ? `<p class="dept-note">${escapeHtml(content.closing.note)}</p>`
            : ''
        }
      </section>
    `
    : ''

  return `
    <p class="login-eyebrow">Departamento</p>
    <h1 class="login-title dept-title">${titled(content.title, content.icon)}</h1>
    ${content.tagline ? `<p class="dept-tagline">${escapeHtml(content.tagline)}</p>` : ''}
    <div class="dept-intro">${intro}</div>
    ${masters}
    ${assortmentLead}
    ${roles}
    ${secret}
    ${specialty}
    ${international}
    ${ingredients}
    ${formula}
    ${usage}
    ${compatibility}
    ${nutrition}
    ${warnings}
    ${faq}
    ${certifications}
    ${coupage}
    ${aging}
    ${blend}
    ${future}
    ${tastingNotes}
    ${production}
    ${quality}
    ${curations}
    ${tasting}
    ${pairing}
    ${prize}
    ${curiosities}
    ${closing}
  `
}

function renderGrid() {
  gridEl.replaceChildren()

  DEPARTMENTS.forEach((dept, index) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'dept-tile'
    btn.role = 'option'
    btn.dataset.deptId = dept.id
    btn.setAttribute('aria-label', dept.name)
    btn.style.setProperty('--dept-color', dept.color)
    btn.style.setProperty('--stagger', `${60 + index * 40}ms`)
    btn.classList.add('dept-tile--enter')

    const thumb = dept.thumb || dept.image
    btn.innerHTML = `
      <span class="dept-tile-media">
        <span class="dept-tile-bar" aria-hidden="true"></span>
        <img class="dept-tile-image" src="${thumb}" alt="${dept.name}" loading="eager" decoding="async" />
      </span>
      <span class="dept-tile-label">${dept.name}</span>
    `

    btn.addEventListener('click', () => navigateTo(deptPath(dept.id)))
    gridEl.appendChild(btn)
  })
}

function showList() {
  closeImageLightbox()
  viewDetail.hidden = true
  viewList.hidden = false
  document.body.style.overflow = ''
  document.title = 'JUMPER DAY'
}

function showDetail(dept) {
  localStorage.setItem(STORAGE_KEY, dept.id)

  detailBar.style.background = dept.color
  detailImage.src = dept.image
  detailImage.alt = dept.name
  detailImage.decoding = 'async'
  detailImage.loading = 'eager'
  detailBody.innerHTML = renderDeptContent(dept.content)

  viewList.hidden = true
  viewDetail.hidden = false
  document.body.style.overflow = 'hidden'
  document.title = `${dept.name} · JUMPER DAY`
  viewDetail.querySelector('.detail-main')?.scrollTo({ top: 0 })
}

function applyRoute(pathname = window.location.pathname) {
  const id = pathToDeptId(pathname)

  if (!id) {
    showList()
    return
  }

  const dept = getDepartmentById(id)
  if (!dept) {
    history.replaceState({}, '', '/')
    showList()
    return
  }

  showDetail(dept)
}

function navigateTo(path) {
  if (window.location.pathname === path) {
    applyRoute(path)
    return
  }
  history.pushState({}, '', path)
  applyRoute(path)
}

function openImageLightbox() {
  if (!detailImage.src) return
  lightboxImage.src = detailImage.currentSrc || detailImage.src
  lightboxImage.alt = detailImage.alt || 'Imagen del departamento'
  imageLightbox.hidden = false
  document.body.style.overflow = 'hidden'
  btnLightboxClose.focus()
}

function closeImageLightbox() {
  if (imageLightbox.hidden) return
  imageLightbox.hidden = true
  lightboxImage.removeAttribute('src')
  lightboxImage.alt = ''
  if (!viewDetail.hidden) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

btnBack.addEventListener('click', () => {
  closeImageLightbox()
  navigateTo('/')
})

btnImageExpand.addEventListener('click', (event) => {
  event.stopPropagation()
  openImageLightbox()
})

btnLightboxClose.addEventListener('click', () => closeImageLightbox())

imageLightbox.addEventListener('click', (event) => {
  if (event.target === imageLightbox) closeImageLightbox()
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (!imageLightbox.hidden) {
    closeImageLightbox()
    return
  }
  if (!viewDetail.hidden) {
    navigateTo('/')
  }
})

window.addEventListener('popstate', () => {
  closeImageLightbox()
  applyRoute()
})

renderGrid()
applyRoute()
