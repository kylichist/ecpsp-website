import {partners} from './data'
import './partners.css'

const Partners = () => (
    <section className="partners" id="partners" aria-labelledby="partners-title">
        <h2 id="partners-title" className="partners-title">Партнеры</h2>
        <div className="partners-grid">
            {partners.map(partner => (
                <div className="partner-item" key={partner.id}>
                    <div className="partner-logo">
                        <img
                            loading="lazy"
                            decoding="async"
                            src={partner.logo}
                            alt={partner.name}
                        />
                        <div className="partner-caption" aria-hidden="true">{partner.name}</div>
                    </div>
                </div>
            ))}
        </div>
    </section>
)

export default Partners
