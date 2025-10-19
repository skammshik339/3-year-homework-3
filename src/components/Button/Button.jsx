import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { addStudent } from '../../store/StudentsSlice';
import { removeStudent } from '../../store/StudentsSlice';
import { saveToLocalStorage } from '../../utils/localeStorage';
import './Button.css'

function Button() {
  const students = useSelector(state => state.students)
  const studentName = useSelector(state => state.input.studentName)
  const dispatch = useDispatch()

  useEffect(() => {
    saveToLocalStorage(students, 'studentsData')
  }, [students])

  const AddStudentFunc = () => {
    const newStudent = {
      name: studentName,
      marks: '',
      total_score: 0
    }
    dispatch(addStudent(newStudent))
  }

  // dispatch(removeStudent())

  return (
      <button className='add' onClick={AddStudentFunc}>Добавить пользователя +</button>
  )
}

export default Button
