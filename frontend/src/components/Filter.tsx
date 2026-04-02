import { Search } from 'lucide-react';

export function Filter (){
    return (
        <div className="flex flex-col items-center mt-10">
            <p className="font-bold text-[#00A2F7] text-xl">Busque o conteúdo que deseja assitir hoje</p>
            <p className="text-[#09A3FB] text-sm">Conteúdo exclusivo todos os dias</p>
            
            <div className="flex gap-2 items-center mt-2">
                
                <input type="text" 
                className="bg-white border px-2! border-[#F2F2F2] rounded-md w-153.75 h-8.75
                 text-sm text-[#CECECE]" placeholder='Busque aqui!'
                id='busca'></input>

                <div className='h-8.75 w-8.75 flex justify-center 
                    items-center rounded-md bg-[#E1F4FF] cursor-pointer'>
                    <Search size={24} className='text-[#00A2F7]' />
                </div>

            </div>
        </div>
    )
}