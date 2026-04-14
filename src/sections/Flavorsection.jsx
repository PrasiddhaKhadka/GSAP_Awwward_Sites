import FlavorTitle from '../components/Flavortitle'

const FlavorSection=()=>{
    return (
       <section className="flavor-section">
            <div className="h-full flex lg:flex-row flex-col items-center relative border-4 border-blue-800">
                <div className="lg:w-[57%] flex-none h-80 lg:h-full md:mt-20 xl:mt-0  border-3 border-red-800">
                    <FlavorTitle />
                </div>
                <div className="">
                    {/* <FlavorTitle /> */}

                </div>

            </div>
       </section>
    )
}


export default FlavorSection