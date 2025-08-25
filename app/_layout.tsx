import { Children } from "react";
import Product from "./components/Product/Product";
// import Quotes from "./components/Quotes/Quotes";
import MainLayout from "./MainLayout/MainLayout";



export default function RootLayout() {



  return (
    <MainLayout children={
      <>
        {/* <Quotes /> */}
        <Product />
      </>
    }>
    </MainLayout>
  )

}