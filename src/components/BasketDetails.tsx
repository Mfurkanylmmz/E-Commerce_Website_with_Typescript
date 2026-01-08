import React, { useEffect, useState } from 'react';
import Drawer from '@mui/material/Drawer'
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { setDrawer, updateBalance } from '../redux/appSlice';
import type { ProductType, UserType } from '../types/Types';
import Button from '@mui/material/Button';
import { calculateBasket, removeProductFromBasket, setBasket } from '../redux/basketSlice';
import { toast } from 'react-toastify';


function BasketDetails() {

    const { drawer, currentUser } = useSelector((state: RootState) => state.app)
    const { basket, totalAmount } = useSelector((state: RootState) => state.basket)
    const dispatch = useDispatch()
    const closeDrawer = () => {
        dispatch(setDrawer(false))
    }

    useEffect(() => {
        dispatch(calculateBasket())
    }, [basket])

    const removeProduct = (productId: number) => {
        dispatch(removeProductFromBasket(productId))
    }

    const buy = () => {

        if (currentUser?.balance && currentUser?.balance < totalAmount) {
            toast.warn("Yetersiz Bakiye")
            return
        }
        if (currentUser?.balance) {

            const remainingTotal = currentUser.balance - totalAmount
            const payload: UserType = {
                ...currentUser,
                balance: remainingTotal
            }
            dispatch(updateBalance(payload))
            dispatch(setBasket([]))
            localStorage.removeItem("basket")
            toast.success("Ürünler satın alınmıştır")

        }


    }


    return (
        <Drawer open={drawer} anchor="right" sx={{ width: "200px" }} onClose={closeDrawer}>
            {
                basket && basket.map((product: ProductType, index: number) => (
                    <>
                        <div key={index} style={{ display: 'flex', flexDirection: 'row', alignItems: "center", justifyContent: "flex-start", marginTop: "20px" }}>
                            <div style={{ marginRight: "10px" }}> <img src={product.image} width={60} height={60} /></div>
                            <div style={{ width: "400px" }}>
                                <div style={{ fontFamily: "arial", fontWeight: "bold" }}>{product.title.substring(0, 30)}</div>
                                <div>{product.description.substring(0, 40)} </div>
                            </div>

                            <div style={{ marginRight: "20px" }}>Adet: {product.count}</div>
                            <div style={{ width: "80px", fontFamily: "arial", fontSize: "16px", fontWeight: "bold", color: "red" }}>{product.price}₺ </div>

                            <div><Button onClick={() => removeProduct(product.id)} size="small" sx={{ textTransform: "none" }} variant="outlined"> Sepetten Çıkar</Button> </div>

                        </div>


                    </>
                ))

            }
            <div style={{ display: 'flex', flexDirection: "column", alignItems: "center", justifyContent: "center" }}>

                <div style={{ fontWeight: "bold", fontFamily: "arial", fontSize: "20px", marginTop: "20px" }}>Toplam Tutar:{totalAmount}₺ </div>
                <div><Button onClick={buy} sx={{ marginTop: "20px", textTransform: "none", height: "30px" }} size="small" variant="contained" color="success">Satın Al</Button></div>
            </div>
        </Drawer >

    )
}

export default BasketDetails
