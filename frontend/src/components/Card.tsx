

type CardProps = {
    logoComponente: string,
    title: string,
};


export const Card = ({ title, logoComponente }: CardProps) => {
    return <div className="border border-[#00A2F7] rounded-sm 
    p-4! flex flex-col">
        <div className="flex-1 flex justify-center items-center">
            <img src={ logoComponente } className="w-32 mx-auto!" alt="react logo" />
        </div>
        <p className="text-[#00A2F7] text-base mt-2! flex justify-center items-center">{title}</p>
        <p className="text-[#00A2F7] text-md mt-1! flex justify-center items-center">9h</p>
        <button className="bg-[#00A2F7] text-white py-2! w-full cursor-pointer 
        rounded-sm mt-2!">Inscreva-se</button>
    </div>
}