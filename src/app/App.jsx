import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom"
import Footer from "../elements/footer/Footer"
import Header from "../elements/header/Header"
import HomePage from "../pages/homePage/HomePage"
import Discount from "../pages/discount/Discount"
import About from "../pages/About/About"
import Contact from "../pages/contact/Contact"
import Wishlist from "../pages/wishlist/wishlist"
import LoginUser from "../pages/loginUser/LoginUser"
import ErrorPage from "../pages/errorPage/ErrorPage"
import UserAccount from "../pages/user/UserAccount"
import UserAddressBook from "../pages/user/userContent/userAddressBook/UserAddressBook"
import UserProfile from "../pages/user/userContent/userProfile/UserProfile"
import UserPaymentOptions from "../pages/user/userContent/userPaymentOptions/UserPaymentOptions"
import UserCancellations from "../pages/user/userContent/userCancellations/UserCancellations"
import UserDeliveredOrders from "../pages/user/userContent/UserDeliveredOrders/UserDeliveredOrders"
import UserOrdersReturn from "../pages/user/userContent/userOrdersReturn/UserOrdersReturn"
import ProductsNav from "../pages/products/productsNav/ProductsNav"
import Product from "../pages/product/Product"





import Test from "../test/test"
import MainProducts from "../pages/products/products/MainProducts"
import MainAllProducts from "../elements/components/mainAllProducts/MainAllProducts"
import SortCategories from "../elements/components/mainHomePage/sortCategories/SortCategories"
import MainBasket from "../pages/basket/MainBasket"
import PaymentForGoods from "../pages/paymentForGoods/PaymentForGoods"

const Root = () => {
  return (
    <div className="main__Container">
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Root />}>
            <Route index element={<HomePage />} />

            <Route path="/ProductsNav" element={<ProductsNav />} >
              <Route index element={<MainAllProducts />} />
              <Route path=":slug" element={<MainProducts />} />
            </Route>
            <Route path="ProductsNav/product/:id" element={<Product />} />


            <Route path="Discount" element={<Discount />} />
            <Route path="Contact" element={<Contact />} />
            <Route path="About" element={<About />} />
            <Route path="Wishlist" element={<Wishlist />} />

            <Route path="MainBasket" element={<MainBasket />} />
            <Route path="MainBasket/PaymentForGoods/:userId" element={<PaymentForGoods />} />

            <Route path="LoginUser" element={<LoginUser />} />
            <Route path="SortCategories" element={<SortCategories />} />




            <Route path="UserAccount" element={<UserAccount />} >
              <Route index element={<UserAddressBook />} />
              <Route path="UserAddressBook" element={<UserAddressBook />} />
              <Route path="UserProfile" element={<UserProfile />} />
              <Route path="UserPaymentOptions" element={<UserPaymentOptions />} />
              <Route path="UserDeliveredOrders" element={<UserDeliveredOrders />} />
              <Route path="UserCancellations" element={<UserCancellations />} />
              <Route path="UserOrdersReturn" element={<UserOrdersReturn />} />
            </Route>


            <Route path="*" element={<ErrorPage />} />


            <Route path="Test" element={<Test />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
