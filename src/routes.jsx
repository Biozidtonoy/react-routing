import App from './App';
import Menu from './pages/Menu';
import About from './pages/About';
import Dashboard from './pages/Dashboard';

const routes = [
        {
            path : '/',
            element : <App/>,
        },
        {
            path : '/menu',
            element : <Menu/>
        },
        {
            path : '/about',
            element : <About/>
        },
        {
            path : '/dashboard',
            element : <Dashboard/>
        }
        
]

export default routes
