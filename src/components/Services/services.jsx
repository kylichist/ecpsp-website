import {useState} from 'react'
import {AnimatePresence} from 'framer-motion'
import * as m from 'framer-motion/m'
import useReducedMotion from '../../useReducedMotion'

import {services} from './data'
import './services.css'

const Services = () => {
    const reducedMotion = useReducedMotion()
    const [openId, setOpenId] = useState(null)

    return (
        <section id="services" className="services" aria-labelledby="services-title">
            <div id="services-scroll" className="services-container">
                <h2 id="services-title">Услуги</h2>
                {services.map(service => {
                    const expanded = openId === service.id
                    const hasDetails = service.details.length > 0
                    return (
                        <div key={service.id} className={expanded ? 'service-card active' : 'service-card'}>
                            <h3>
                                {hasDetails ? (
                                    <button
                                        className="service-header"
                                        type="button"
                                        aria-expanded={expanded}
                                        aria-controls={`service-${service.id}`}
                                        onClick={() => setOpenId(expanded ? null : service.id)}
                                    >
                                        {service.title}
                                        <span className="service-arrow" aria-hidden="true">▼</span>
                                    </button>
                                ) : <span className="service-header">{service.title}</span>}
                            </h3>
                            {hasDetails && (
                                <div id={`service-${service.id}`}>
                                    <AnimatePresence>
                                        {expanded && (
                                            <m.div
                                                className="service-details-wrapper"
                                                initial={reducedMotion ? false : {height: 0, opacity: 0}}
                                                animate={{height: 'auto', opacity: 1}}
                                                exit={{height: 0, opacity: 0}}
                                                transition={{duration: reducedMotion ? 0 : 0.4, ease: 'easeInOut'}}
                                            >
                                                <ul className="service-details">
                                                    {service.details.map(item => <li key={item}>{item}</li>)}
                                                </ul>
                                            </m.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default Services
