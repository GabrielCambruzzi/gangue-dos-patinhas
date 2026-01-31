import AboutImg from '../assets/AboutImg.png'

function About() {
    return (
        <section>
            <div className='bg-gradient-to-t from-orange-500 via-orange-400 to-orange-300 backdrop-blur-md shadow-md w-full h-full flex flex-col lg:flex-row'>
                <div className='w-full lg:w-3xl text-center lg:text-start p-7 lg:p-20'>
                    <h2 className='text-white text-3xl md:text-4xl font-bold mb-3'>Sobre Nós</h2>
                    <hr className='border border-orange-500 w-30 mx-auto lg:mx-0 mb-5 rounded-2xl'/>
                    <p className='text-white text-xl md:text-2xl'>Somos um grupo de voluntários apaixonados por animais que atua há 16 anos na causa animal em Jaraguá do Sul, SC. <br /> <br />Nosso trabalho é conectar pessoas, histórias e oportunidades — ajudando animais perdidos a reencontrarem suas famílias e divulgando pets que precisam de um novo lar cheio de amor. <br /><br />Não somos uma ONG e não possuímos sede física. Atuamos de forma voluntária e independente, usando nossos canais para dar visibilidade a casos de adoção, animais perdidos e encontrados, sempre incentivando a adoção responsável.</p>
                </div>
                <div className='flex items-center justify-center'>
                    <img src={AboutImg} alt="Imagem Familia com cachorro" className='w-xl lg:w-3xl'/>
                </div>
            </div>

        </section>
    )
}

export default About