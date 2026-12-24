import './hero.css'

const HERO_DESCRIPTION = `Добро пожаловать на сайт нашей компании — надежного партнера в сфере комплексного сопровождения строительной отрасли!
Мы предлагаем широкий спектр услуг, включающих обследование и мониторинг зданий и сооружений, строительный контроль, технический надзор и лабораторное сопровождение проектов любого уровня сложности. Наш профессиональный коллектив и современное оборудование позволяют гарантировать точность, объективность и своевременность выполняемых работ.
Обратившись к нам, вы получите полную поддержку на каждом этапе реализации вашего проекта — от первичной диагностики объекта до выдачи заключительных отчетов и рекомендаций. Вместе мы обеспечим безопасность, долговечность и экономичность ваших строительно-монтажных мероприятий.`

const Hero = () => (
    <section id="about" className="hero" aria-labelledby="about-title">
        <h1 id="about-title" className="hero-title">
            Добро пожаловать в ЭЦ «ПСП»!
        </h1>
        <div className="hero-content">
            <img
                className="hero-logo"
                src="/images/logo.png"
                alt="ЭЦ ПСП — обследование и проектирование зданий и сооружений"
                width="715"
                height="714"
            />
            <div className="hero-description">
                <span className="hero-quote-mark top" aria-hidden="true">“</span>
                <p>{HERO_DESCRIPTION}</p>
                <span className="hero-quote-mark bottom" aria-hidden="true">”</span>
            </div>
        </div>
    </section>
)

export default Hero
