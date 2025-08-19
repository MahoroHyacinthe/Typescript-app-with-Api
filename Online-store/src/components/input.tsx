type Input ={
    label:string;
    classname:string;
    placeholder:string;
    name:string
    labelclass:string
}

const Inputs:React.FC<Input> =({...Input}) =>{

    return (
        <div>
            {Input.label  && ( 
                <div className="">
                    <label className={Input.labelclass} htmlFor="">
                        {Input.label}
                        <input className={Input.classname} type={Input.name} name="" id="" placeholder={Input.placeholder}/>
                    </label>
                </div>)
        }
        </div>
       
    )
}

export default Inputs