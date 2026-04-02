import { useState } from "react"

export const Info = () => {
    
    const [soma, setSoma] = useState(5)
    
    const fazerSoma = () => {
        setSoma(soma +3);
        console.log(soma);
    };
    
    console.log(soma);
    
    return <div className="mt-2 flex w-full justify-between items-center">
        <div className="flex flex-col gap-2 text-[#00A2F7] p-2!">
            <p className="font-bold">Pratique com projetos reais</p>
            <p className="text-sm w-175">Em vez de apenas ensinar teoria, focamos em código real para inspirar seu próximo projeto. Aprender não precisa ser chato.</p>
            <button className="bg-[#00A2F7] text-white py-2! cursor-pointer 
        rounded-sm mt-2! w-39 h-10" onClick={fazerSoma}>Ver biblioteca</button>
        </div>
        <div className="flex flex-col gap-2 text-[#00A2F7] bg-white rounded-md p-2!">
            <p className="font-bold">Curso rápido</p>
            <p className="text-sm">Cursos práticos de curta duração</p>
            <button className="border text-[#00A2F7] bg-white
            rounded-sm mt-2! w-39 h-10">Assistir</button>
        </div>
    </div>
}