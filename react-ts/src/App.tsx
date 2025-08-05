import './App.css'
import type { employee } from './Objects';
import Random from './random';
import { get } from 'lodash';

function App() {
  const handleButtonClick = (x: number, y:number) =>{
    const sum = `The output of given value is: ${x + y}`;
    console.log(sum);
  }

  const handleDisplayData = () => {
    const newEmployee: employee = {
      id: 20244203130,
      name: "Sakib",
      current_salary: 10000,
      retire: (date: Date) =>{
        console.log("You are old enough to retire");
        return date;
      }
    };

    console.log('newEmployee :>> ', newEmployee);
    console.log(get(newEmployee, 'retire', {}));
  }
  return (
    <div>
      <Random />
      <button onClick={()=>handleButtonClick(10, 20)}>Pop up</button>
      <button onClick={handleDisplayData}>Show Data</button>

    </div>
  )
}

export default App
