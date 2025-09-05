import logo from './logo.svg';
import './App.scss';
import MyComponent from './example/MyComponent';
import ListTodo from './Todos/ListTodo';
import Nav from './Navigation/Nav';
import Home from './Navigation/Home';
import ListUser from './Users/ListUser';
import DetailUser from './Users/DetailUser';
import { ToastContainer } from 'react-toastify';
import {
  BrowserRouter,
  Switch,
  Route,
  Link
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>

      <div className="App">
        <header className="App-header">
          <Nav />
          <img src={logo} className="App-logo" alt="logo" />
          <p>Todo App</p>
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/todo" component={ListTodo} />
            <Route path="/about" component={MyComponent} />
            <Route path="/user" exact component={ListUser} />
            <Route path="/user/:id" component={DetailUser} />
          </Switch>

        </header>



        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </BrowserRouter>
  );
}

export default App;