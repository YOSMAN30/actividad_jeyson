import { useState } from 'react';

export default function Card (){

    const [darkmode, setDarkmode] = useState(false);

    const toggletheme = () => setDarkmode(!darkmode);


 return (
    <div className="max-w-sm mx-auto p-6 bg-slate-50 shadow-lg rounded-lg">
        <img src="https://i.pravatar.cc/150?img=3" alt="avatar" className="rounded-full w-32 h-32 mx-auto"/>
        <h2 className="mt-4 text-2xl font-semibold text-slate-800 text-center"> JUAN CUBIDES </h2>
        <p className="mt-2 text-slate-600 text-center"> Desarrolladora Front End apasionado por lo penes </p>
        <button 
            onClick={toggletheme}
            className={`mt-4 px-4 py-2 rounded transition duration-300 
                ${darkmode ? 'bg-emerald-600 text-white hover:bg-emerald-800' : 'bg-slate-200 text-slate-900 hover:bg-slate-400'}`}>
            CAMBIAR TEMA COLOR
        </button>
    </div>
)
}
