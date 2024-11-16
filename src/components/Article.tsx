import { Link } from 'react-router-dom';

const Artilce = () => {
  return (
    <div>
      <p>※ Here is【<b>Article</b>】</p>
      <ol>
        <li><Link to='/'       >StartPage</Link></li>
        <li><Link to='/article'>Article</Link></li>
        <li><Link to='/draft'  >Draft</Link></li>
     {/*<li><Link to='/stage'  >Staging</Link></li>
        <li><Link to='/secret' >Secret</Link></li>*/}
      </ol>
    </div>
  )
}
export default Artilce;