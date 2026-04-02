import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/Header';
import { Footer } from './components/Footer';
import { Filter } from './components/Filter';
import { Card } from './components/Card';
import { Info } from './components/Info';

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <div className='flex flex-col h-screen bg-[#F4FBFF] items-center'>
        
        <Header />
        
        <main className='flex-1 max-w-300 m-auto w-full px-4'>
          <Filter />

          <div className='bg-white rounded-md py-4! mt-8! text-xl'>
            <p className='text-[#00A2F7] font-bold text-center'>Os cursos mais buscados</p>
              <div className='grid grid-cols-4 gap-2 py-8!'>
                <Card title="Fundamentos do React.js" logoComponente="./react.png"/> 
                <Card title="Fundamentos do Node.js" logoComponente="./node.png"/>
                <Card title="Fundamentos do Next.js" logoComponente="./Next.png"/> 
                <Card title="Fundamentos do TailwindCSS" logoComponente="./TailwindCSS.png"/> 
              </div>
          </div>
          <div className='mt-10.5!'>
            <Info />
          </div>

        </main>
      
      <Footer />
      </div>
    </StrictMode>,
  )
} else {
  console.error("Não foi possível encontrar o elemento root no HTML.");
}