import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StartPage from './StartPage';
import Article   from './Article';
import Draft     from './Draft';
//import Stage     from './Stage';
//import Secret    from './Secret';

//const Router = () => {
//  return (
//    <BrowserRouter>
//      <Routes>
//        <Route path='/'        element={<StartPage />} />
//        <Route path='/article' element={<Article />} />
//        <Route path='/draft'   element={<Draft />} />
//     {/*<Route path='/stage'   element={<Stage />} />
//        <Route path='/secret'  element={<Secret />} />
//        <Route path='/xxxxxxx' element={<xxxxxxx />} />*/}
//      </Routes>
//    </BrowserRouter>
//  )
//}
//export default Router;

export default class Router extends React.Component {
  render() {
    return (
      <BrowserRouter>
      <Routes>
        <Route path='/'        element={<StartPage />} />
        <Route path='/article' element={<Article />} />
        <Route path='/draft'   element={<Draft />} />
     {/*<Route path='/stage'   element={<Stage />} />
        <Route path='/secret'  element={<Secret />} />
        <Route path='/xxxxxxx' element={<xxxxxxx />} />*/}
      </Routes>
    </BrowserRouter>
    )
  }
}