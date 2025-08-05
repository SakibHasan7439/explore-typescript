import { useState } from "react";
import CalculateTax from "../calculate";

const Random = () => {
    type user = {
        name: string,
        profession: string,
        id: number,
        company: string,
        isJobHolder: boolean,
        skills: string[]
    };

    const user: user = {
        name: "sakib",
        profession: "Junior Software Developer",
        id: 20244203130,
        company: "edutechs",
        isJobHolder: true,
        skills: ["Typescript", "Firebase", "React", "Antd"]
    };

    const [totalTax, setTotalTax] = useState(0);
    const handleButtonClick = () =>{
        const income: number = 54000;
        const taxYear: number = 2022
        setTotalTax(CalculateTax(income, taxYear));
    }

    return (
        <div>
            <button onClick={handleButtonClick}>Calculate Tax</button>
            <p style={{fontSize: '3rem', textAlign: 'center', fontWeight: 'bold'}}>
                {totalTax}
            </p>
        </div>
    );
};

export default Random;