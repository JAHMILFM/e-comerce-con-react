import { Outlet} from "react-router-dom"
import PageNav from "./PageNav"
import PageFooter from "./PageFooter"
import './css/Footer.css';

const AppLayout = () => {
  return (
    <>
      <div className="container">
        <PageNav />
        <main className="main-content">
        <Outlet />
      </main>
      </div>  
      <PageFooter />
    </>
  );
};


export default AppLayout
