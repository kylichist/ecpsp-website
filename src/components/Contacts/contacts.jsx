import {useRef} from 'react'

import './contacts.css'

const Contacts = () => {
    const directions = useRef(null)

    const showDirections = event => {
        event.currentTarget.focus({preventScroll: true})
        directions.current.showModal()
    }

    return (
        <section id="contacts" className="contacts" aria-labelledby="contacts-title">
            <div className="contacts-content">
                <div className="contacts-text">
                    <h2 id="contacts-title" className="contacts-heading">Контакты</h2>
                    <div className="contacts-section">
                        <h3>Технический директор</h3>
                        <p>Тимофеев Антон Михайлович</p>
                        <p><a href="tel:+79215751463">+7 (921) 575-14-63</a></p>
                        <p><a href="mailto:anton260977@mail.ru">anton260977@mail.ru</a></p>
                    </div>
                    <div className="contacts-section">
                        <h3>Генеральный директор</h3>
                        <p>Демешко Александр Евгеньевич</p>
                        <p><a href="mailto:spb@ecpsp.ch">spb@ecpsp.ch</a></p>
                    </div>
                    <div className="contacts-section">
                        <h3>Офисы</h3>
                        <p>
                            196070, г. Санкт-Петербург, Московский пр-т, д. 183–185, лит. А, к. 8, пом. 788Н, ЖК «Граф
                            Орлов», домофон 788 —{' '}
                            <button
                                type="button"
                                className="directions-trigger"
                                aria-haspopup="dialog"
                                aria-controls="directions"
                                onClick={showDirections}
                            >
                                Как добраться?
                            </button>
                        </p>
                        <p>Городской телефон офиса в ЖК «Граф Орлов»: <a
                            href="tel:+78126025752">602-57-52</a></p>
                        <p>
                            191144, г. Санкт-Петербург, 5-я Советская ул., д. 38, пом. 1Н, часть офиса 2
                        </p>
                    </div>
                </div>
                <div className="contacts-map">
                    <iframe
                        loading="lazy"
                        src="https://yandex.ru/map-widget/v1/?um=constructor%3Aeb5bf0d2b96973b27a146282fbe5a9fc96e0939e09f59cf4d4bba5cf5a7abeca&amp;source=constructor"
                        width="100%"
                        height="100%"
                        title="Карта офисов"
                    />
                </div>
            </div>
            <dialog
                ref={directions}
                id="directions"
                className="directions-dialog"
                aria-label="Как добраться до офиса"
                onClick={event => {
                    if (event.target === event.currentTarget) directions.current.close()
                }}
            >
                <button
                    type="button"
                    className="directions-close"
                    aria-label="Закрыть схему проезда"
                    onClick={() => directions.current.close()}
                >×</button>
                <img
                    src="/images/contacts/path_to_office1.jpg"
                    loading="lazy"
                    width="1265"
                    height="1280"
                    decoding="async"
                    alt="Въезд с Варшавской улицы через ворота ближе к улице Победы. На въезде сообщите, что едете в ЭЦ ПСП, помещение 788-Н. Поверните направо во двор. Парадная в углу между пунктами выдачи Ozon и Wildberries, домофон 788, второй этаж."
                    className="directions-image"
                />
            </dialog>
        </section>
    )
}

export default Contacts
