import Banner from '../assets/BannerPatinhas.png'
import BannerMobile from '../assets/BannerMobile.png'

function Hero() {
    return (
        <section>
            <div style={{backgroundImage: `url(${BannerMobile})`}} className='  md:hidden w-full h-191 bg-cover'>
                <div className='text-center py-5 px-3 w-full h-191 bg-gradient-to-b from-orange-500/40 via-orange-400/20 to-black/30'>
                    <h1 className='text-2xl font-extrabold text-white mt-3 mb-89 uppercase'>Um novo começo <br />começa com um encontro.</h1>  
                    <p className='text-2xl font-extrabold  uppercase text-white'>Divulgamos pets para adoção e ajudamos animais perdidos a serem encontrados.</p>   
                    <button className='w-60 h-12 mt-10 bg-[#92400E] rounded-full font-inter tracking-wider font-bold text-md text-white hover:text-orange-300 transition-all duration-300 cursor-pointer'>
                    Contato
                    </button>   
                </div>  
            </div>


            <div style={{ backgroundImage: `url(${Banner})`}} className='w-full h-90 lg:h-165 bg-cover hidden md:block'>
                <div className='bg-gradient-to-b from-orange-500/40 via-orange-400/20 to-black/30 w-full h-90 lg:h-165'>
                    <h1 className='pt-17 lg:pt-50 pl-10 lg:pl-20 text-3xl lg:text-5xl text-white font-extrabold capitalize'>Um novo começo <br className='lg:hidden'/>começa <br className='md:hidden lg:block'/>com um <br className='lg:hidden'/>encontro</h1>
                    <p className='md:hidden lg:block text-2xl text-white font-bold mt-5 ml-20'>Um canal de amor, adoção e reencontros, conectando <br />animais a novos lares cheios de amor.</p>
                    <button className='w-35 lg:w-60 h-10 lg:h-12 mt-5 ml-10 lg:ml-20 bg-[#92400E] rounded-full font-inter tracking-wider font-bold text-md lg:text-xl text-white hover:text-orange-300 transition-all duration-300 cursor-pointer'>
                    Contato
                    </button> 
                </div>
                
            </div>
        </section>
        
    )
}

export default Hero