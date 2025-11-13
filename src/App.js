import './App.css';
import ShopItemClass from './component/ShopItemClass';
import item from './component/item';

function App() {
  return (
    <div>
      <div className="title">
        <h1>Задание - 1</h1>
      </div>
      
      <div className="container">
        <div className="background-element">
        </div>
        <div className="highlight-window">
          <div className='highlight-overlay'></div>
        </div>
        <div className="window">
          <ShopItemClass item={item} />
        </div>
      </div>
    </div>
  );
}

export default App;
