import {licenses} from './data'
import './licenses.css'

const Licenses = () => (
    <section id="licenses" className="licenses" aria-labelledby="licenses-title">
        <div id="licenses-scroll" className="licenses-section">
            <h2 id="licenses-title" className="licenses-title">Лицензии</h2>
            <div className="licenses-grid">
                {licenses.map(license => (
                    <a
                        key={license.id}
                        className="licenses-item"
                        href={license.pdf}
                        aria-label={`${license.title} (PDF)`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src={license.img}
                            alt={license.title}
                            width={license.width}
                            height={license.height}
                            loading="lazy"
                            decoding="async"
                        />
                        <p>{license.title}</p>
                    </a>
                ))}
            </div>
        </div>
    </section>
)

export default Licenses
