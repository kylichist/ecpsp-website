import {LazyMotion, domAnimation} from 'framer-motion'
import {createRoot} from 'react-dom/client'

import './fonts.css'
import './style.css'
import Home from './views/Home/home'

createRoot(document.getElementById('app')).render(
    <LazyMotion features={domAnimation} strict>
        <Home/>
    </LazyMotion>
)
