import { Link } from 'react-router-dom';
import './errorUser.scss'

const ErrorPage = () => {
  return (
    <div className='container error'>
      <h1 className='error__Title'>404 Not Found</h1>
      <div className='error__Text'>Your visited page not found. You may go home page.</div>
      <button className='btn__Error'>
        <Link to='/'>Back to home page</Link>
      </button>
    </div>

  )

};

export default ErrorPage;
