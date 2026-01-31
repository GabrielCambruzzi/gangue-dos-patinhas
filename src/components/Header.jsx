import Logo from '../assets/Logo-Gangue-dos-Patinhas.png'

function Header() {

    return (
        <header className='relative w-full h-20 md:30 bg-gradient-to-t from-orange-500 via-orange-400 to-orange-300 backdrop-blur-md shadow-md flex items-center justify-center md:justify-between md:px-10 z-50'>
            <div className='w-30'>
                <img src={Logo} alt="Logo Gangue dos Patinhas" />
            </div>
            <div className='hidden md:block'>
                <nav>
                   <ul className='flex items-center justify-center gap-5 text-white  font-bold  max-md:text-xl lg:text-2xl capitalize'>
                        <li>
                            <a href="#" className='hover:text-[#92400E] transition-all duration-300'>Início</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-[#92400E] transition-all duration-300'>Sobre Nós</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-[#92400E] transition-all duration-300'>Doe Agora</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-[#92400E] transition-all duration-300'>Seja voluntario</a>
                        </li>
                    </ul> 
                </nav>
            </div>
            <div className='hidden md:block'>
                <button className='w-30 lg:w-40 h-10 lg:h-11 bg-[#92400E] rounded-full font-inter tracking-wider font-bold text-md text-white hover:text-orange-300 transition-all duration-300 cursor-pointer'>
                    Contato
                </button>
            </div>
        </header>
    )
}

export default Header