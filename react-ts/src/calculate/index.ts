
function CalculateTax(income: number, taxYear: number): number{
    if(taxYear < 2023) {
        return income * 1.2 ;

    }else {
        return income * 1.3;
    }
};

export default CalculateTax;