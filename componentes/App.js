import React, {useState} from 'react';
import { SafeAreaView,ScrollView } from 'react-native';
import { globalStyles } from './global';

//importação comp(onentes
import Header from './componentes/Header';
import Footer from  './componentes/footer';
import Home from './componentes/Home';
import About from './componentes/About';
import Services from './componentes/Services';
import Contact from './componentes/Contact';
import { SafeAreaView } from 'react-native';

export default function App() {
    const [pagina, setPagina] = useState('home');



    //Função para renderizar a tela base na página atual
    const renderPage = () => {
        switch (página) {
            case ' home';
            return <Home/>;
            case 'sobre';
            return <About/>;
            case 'serviços';
            return <Contact/>;
            default:
                return <Home/>
        }
    };
    return(
        <SafeAreaView style={globalStyles.container}>
            <Header pagina={pagina} setPagina={setPagina} />
            <ScrollView contentContainerStyle={globalStyles.container}/>
            {renderPage()}
        </SafeAreaView>
    )
}