import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StartPage from '../components/StartPage.tsx';
import Article   from '../components/Article.tsx';
import Draft     from '../components/Draft.tsx';
//import Secret    from '../components/Secret.tsx';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'        element={<StartPage />} />
        <Route path='/article' element={<Article />} />
        <Route path='/draft'   element={<Draft />} />
     {/*<Route path='/secret'  element={<Secret />} />*/}
      </Routes>
    </BrowserRouter>
  )
}
export default Router;