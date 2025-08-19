import Inputs from "./input"
const Header = ()=>{

    return(
        <div className="bg-gray-300 p-4 flex justify-between">
            <div className="font-bold">
                products
            </div>
            <Inputs
                label="Search"
                labelclass=" bg-gray-500 sm:w-xs shadow- md:w-md p-2 rounded-2xl text-gray-900"
                name="text"
                placeholder=""
                classname="bg-white sm:w-xs shadow- md:w-md p-1 rounded-2xl text-gray-900 b-0 in-focus:none"
            />
            <div className="pr-10 font-bold  flex justify-evenly gap-5 md:gap-10 lg:gap-15">
                <div>
                    beauty
                </div>
                <div>
                    Food
                </div>
                <div>
                    Interiors
                </div>
            </div>
        </div>
    )
}

export default Header