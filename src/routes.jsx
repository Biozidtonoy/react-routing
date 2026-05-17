import Menu from './pages/Menu';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Order from './pages/Order';
import Pizza from './pages/Pizza';
import Burger from './pages/Burger';
import NotFound from './pages/NotFound';
import ErrorPage from './pages/ErrorPage';


const routes = [
        {
            path : '/',
            element : <Home/>,
        },
        {
            path : '/menu',
            element : <Menu/>,
            errorElement : <ErrorPage/>,
            children : [
                {
                    path : "burger",
                    element : <Burger/>
                },
                {
                    path : "pizza",
                    element : <Pizza/>
                }
            ]
        },
        {
            path : '/about',
            element : <About/>
        },
        {
            path : '/dashboard',
            element : <Dashboard/>,
            children : [
                {
                    path : 'profile',
                    element : <Profile/>
                },
                {
                    path : 'order',
                    element : <Order/>
                }

            ]
        },
        {
            path : "*",
            element : <NotFound/>
        }
        
];

export default routes;
