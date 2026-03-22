import { Link } from 'lucide-react';
import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';


const Date=[
  {
    "id": 1,
    "student_name": "Farhad",
    "physics": 85,
    "chemistry": 78,
    "math": 92,
    "date_recorded": "2026-03-20"
  },
  {
    "id": 2,
    "student_name": "Ariful",
    "physics": 72,
    "chemistry": 88,
    "math": 81,
    "date_recorded": "2026-03-20"
  },
  {
    "id": 3,
    "student_name": "Sajid",
    "physics": 90,
    "chemistry": 82,
    "math": 89,
    "date_recorded": "2026-03-21"
  },
  {
    "id": 4,
    "student_name": "Nabil",
    "physics": 65,
    "chemistry": 74,
    "math": 70,
    "date_recorded": "2026-03-21"
  },
  {
    "id": 5,
    "student_name": "Tanvir",
    "physics": 88,
    "chemistry": 91,
    "math": 95,
    "date_recorded": "2026-03-21"
  }
]

const ResulDate = () => {
    return (
        <div className='mt-70 ml-6'>
            <LineChart width={900} height={800} data={Date}>
                
               
                <XAxis dataKey="student_name"></XAxis>
                <YAxis></YAxis>

                <Line dataKey="math"></Line>
                <Line dataKey="chemistry" stroke='red'></Line>
            

            </LineChart>
            
        </div>
    );
};

export default ResulDate;