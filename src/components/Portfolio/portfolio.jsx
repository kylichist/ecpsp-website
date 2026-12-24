import {useEffect, useRef, useState} from 'react'
import * as m from 'framer-motion/m'
import useReducedMotion from '../../useReducedMotion'

import {filters, projects} from './data'
import './portfolio.css'

const imgById = (id, file) => `/images/projects/${id}/${file}`

const Portfolio = () => {
    const reducedMotion = useReducedMotion()
    const [openId, setOpenId] = useState(null)
    const [itemsPerRow, setItemsPerRow] = useState(3)
    const [activeCategory, setActiveCategory] = useState('all')
    const detailRef = useRef(null)
    const gridRef = useRef(null)
    const filteredProjects = activeCategory === 'all'
        ? projects
        : projects.filter(project => project.categories.includes(activeCategory))
    const openProject = filteredProjects.find(project => project.id === openId)

    useEffect(() => {
        const updateItemsPerRow = () => {
            const style = getComputedStyle(gridRef.current)
            setItemsPerRow(Number(style.getPropertyValue('--items-per-row')) || 1)
        }
        updateItemsPerRow()
        window.addEventListener('resize', updateItemsPerRow)
        return () => window.removeEventListener('resize', updateItemsPerRow)
    }, [])

    useEffect(() => {
        detailRef.current?.scrollIntoView()
    }, [openId])

    const cards = filteredProjects.map(project => {
        const expanded = project.id === openId
        const preview = imgById(project.id, 'preview.webp')
        const largePreview = imgById(project.id, 'preview-large.webp')
        return (
            <m.button
                type="button"
                className="portfolio-item"
                key={project.id}
                aria-expanded={expanded}
                aria-controls={expanded ? 'project-details' : undefined}
                onClick={() => setOpenId(expanded ? null : project.id)}
                initial={reducedMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: reducedMotion ? 0 : 0.25}}
            >
                <img
                    src={preview}
                    srcSet={project.largePreviewWidth
                        ? `${preview} 300w, ${largePreview} ${project.largePreviewWidth}w`
                        : undefined}
                    sizes={project.largePreviewWidth ? 'auto, 300px' : undefined}
                    alt=""
                    className="portfolio-image"
                    loading="lazy"
                    decoding="async"
                    width="300"
                    height="200"
                />
                <span className="portfolio-caption">{project.title}</span>
            </m.button>
        )
    })

    if (openProject) {
        const index = filteredProjects.indexOf(openProject)
        const rowEnd = (Math.floor(index / itemsPerRow) + 1) * itemsPerRow
        cards.splice(rowEnd, 0, (
            <m.div
                id="project-details"
                className="portfolio-detail-wrapper"
                key={`details-${openId}`}
                ref={detailRef}
                initial={reducedMotion ? false : {opacity: 0, height: 0}}
                animate={{opacity: 1, height: 'auto'}}
                transition={{duration: reducedMotion ? 0 : 0.25}}
            >
                <div className="portfolio-detail-content">
                    <div className="portfolio-detail-images">
                        {Object.entries(openProject.photos).map(([file, alt]) => (
                            <img
                                key={file}
                                src={imgById(openId, file)}
                                alt={alt}
                                loading="lazy"
                                decoding="async"
                                onError={event => { event.currentTarget.hidden = true }}
                            />
                        ))}
                    </div>
                    <pre>{openProject.description}</pre>
                </div>
            </m.div>
        ))
    }

    return (
        <section className="gallery-section" id="portfolio" aria-labelledby="portfolio-title">
            <div className="gallery-content portfolio-section">
                <h2 id="portfolio-title" className="portfolio-title">Портфолио</h2>
                <div className="portfolio-filters">
                    {filters.map(category => {
                        const active = activeCategory === category.id
                        return (
                            <button
                                key={category.id}
                                className="portfolio-filter"
                                type="button"
                                aria-pressed={active}
                                onClick={() => {
                                    setOpenId(null)
                                    setActiveCategory(category.id)
                                }}
                            >
                                <span className="filter-label">{category.label}</span>
                                <span className="filter-count">{category.count}</span>
                            </button>
                        )
                    })}
                </div>
                <div className="portfolio-grid" ref={gridRef}>{cards}</div>
            </div>
        </section>
    )
}

export default Portfolio
