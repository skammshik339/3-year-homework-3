import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { updateStudentMarks } from '../../store/StudentsSlice'
import { saveToLocalStorage } from '../../utils/localeStorage'
import './Form.css'

function Form() {
  const students = useSelector(state => state.students)
  const dispatch = useDispatch()

  const handleMarkChange = (e, studentName) => {
    dispatch(updateStudentMarks({ name: studentName, marks: e.target.value }))
    setValue(e.target.value)
  }

  return (
    <>
      {students.map(student => (
        <li className='mark-form' key={student.name}>
          <div className="student-name-div">
            {student.name}
          </div>
          <input type="text" placeholder='Marks...' className='marks-input' onChange={(e) => handleMarkChange(e, student.name)} value={student.marks}/>
          <div className="total-score">{student.total_score}</div>
        </li>
      ))}
    </>
  )
}

export default Form
