
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import {Provider} from 'react-redux'
import store from './Store/Store.jsx'

createRoot(document.getElementById('root')).render(

    <Provider store={store}>
        <App/>
    </Provider>

    // provider is a component which gives the access to all the components
    // it makes the store available to all the components 

)
