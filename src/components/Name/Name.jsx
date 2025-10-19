import { useSelector, useDispatch } from 'react-redux';
import { setName } from '../../store/InputSlice';
import './Name.css'

function Name() {
  const studentName = useSelector(state => state.input.studentName)
  const dispatch = useDispatch()

  const HandleName = (e) => {
    dispatch(setName(e.target.value))
  }

  return (
      <input type="text" placeholder='Имя студента...' className='student-name' onChange={HandleName}/>
  )
}

export default Name
