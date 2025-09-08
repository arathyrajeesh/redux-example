import logo from './logo.svg';
import './App.css';
import PostContainer from './components/PostContainer';
import PostForm from './components/PostForm';

function App() {
  return (
    <div className='App'>
      <PostForm/>
      <PostContainer/>
    </div>
  );
}

export default App;
