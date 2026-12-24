import {useState} from 'react'
import useReducedMotion from '../../useReducedMotion'
import './laboratory.css'

const images = [
    'Измерительный прибор под металлической конструкцией',
    'Измерение ширины трещины в стене с помощью прозрачной шкалы',
    'Проверка сварного шва на стальной пластине с помощью шаблона',
    'Специалист прикладывает датчик к стыку стальных балок',
    'Осмотр стальной балки при свете налобного фонаря',
    'Измерение скорости воздуха у вентиляционной решётки',
    'Тепловизионное обследование участка стены с открытой кирпичной кладкой',
    'Проверка соединения металлических элементов у пола',
    'Специалист проводит измерения на стене выносным датчиком',
    'Проверка влажности стены электронным влагомером',
    'Измерительный прибор рядом с открытой арматурой на кровле',
    'Измерение длины сварного шва стального крепления',
    'Специалист обследует бетонную плиту портативным прибором'
].map((alt, index) => {
    const id = index + 1
    const landscape = id === 2 || id === 11
    return {
        src: `/images/laboratory/${id}.webp`,
        srcSet: `/images/laboratory/${id}@2x.webp 2x`,
        alt,
        width: landscape ? 4 : 3,
        height: landscape ? 3 : 4
    }
})

function handleGalleryKey(event) {
    if (event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const gallery = event.currentTarget
    gallery.scrollLeft = event.key === 'Home' ? 0 : gallery.scrollWidth
}

const Laboratory = () => {
    const reducedMotion = useReducedMotion()
    const [paused, setPaused] = useState(false)
    const [failed, setFailed] = useState([])
    const photos = images.filter(image => !failed.includes(image.src))

    return (
        <section className="gallery-section" id="laboratory" aria-labelledby="laboratory-title">
            <div className="gallery-content">
                <div className="laboratory-heading">
                    <h2 id="laboratory-title" className="laboratory-title">Лаборатория</h2>
                    {!reducedMotion && photos.length > 0 && (
                        <button
                            type="button"
                            className="laboratory-toggle"
                            aria-label={paused ? 'Возобновить прокрутку фотографий' : 'Приостановить прокрутку фотографий'}
                            aria-controls="laboratory-photos"
                            onClick={() => setPaused(value => !value)}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d={paused ? 'M6 3L21 12L6 21Z' : 'M5 4H10V20H5ZM14 4H19V20H14Z'}/>
                            </svg>
                        </button>
                    )}
                </div>
                <div
                    id="laboratory-photos"
                    className="laboratory-slider"
                    role="region"
                    aria-label="Фотографии лаборатории"
                    tabIndex={reducedMotion && photos.length > 0 ? 0 : undefined}
                    onKeyDown={reducedMotion ? handleGalleryKey : undefined}
                >
                    {photos.length === 0 && <p>Фотографии временно недоступны.</p>}
                    <div className={`laboratory-track${paused ? ' paused' : ''}`}>
                        {(reducedMotion ? [0] : [0, 1]).map(copy => (
                            <div className="laboratory-strip" key={copy} aria-hidden={copy === 1}>
                                {photos.map(image => (
                                    <div className="laboratory-slide" key={image.src}>
                                        <img
                                            {...image}
                                            decoding="async"
                                            onError={() => setFailed(prev => [...prev, image.src])}
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Laboratory
