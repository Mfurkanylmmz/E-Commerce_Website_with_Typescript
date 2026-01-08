import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AppSliceType, ProductType, UserType } from '../types/Types'
import React from 'react'

// bütün uygulama genelindeki kullanabileceğim tül slice ları burada toplayacağız 
//  !ortak öğeler gibi düşün misal backDrop


const initialState: AppSliceType = {
    currentUser: null,
    loading: false,
    drawer: false,
    products: []


}



const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {
        setLoading: (state: AppSliceType, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
        setDrawer: (state: AppSliceType, action: PayloadAction<boolean>) => {
            state.drawer = action.payload
        },
        setCurrentUser: (state: AppSliceType, action: PayloadAction<UserType | null>) => {
            state.currentUser = action.payload
        },
        updateBalance: (state: AppSliceType, action: PayloadAction<UserType>) => {
            const user: UserType = {
                ...action.payload
                // id: action.payload.id,
                // username: action.payload.username,
                // password: action.payload.password,
                // balance: action.payload.balance
            }
            state.currentUser = user
            localStorage.setItem("currentUser", JSON.stringify(state.currentUser))



        },
        setProducts: (state: AppSliceType, action: PayloadAction<ProductType[]>) => {
            state.products = action.payload
        },
        filterProducts: (state: AppSliceType, action: PayloadAction<string>) => {

            const tempList: ProductType[] = []

            state.products.map((product: ProductType) => {
                if (product.title.toLowerCase().includes(action.payload.toLowerCase())) {
                    tempList.push(product)
                }
            })
            state.products = [...tempList]
        }

    }
})




export const { setLoading, setCurrentUser, setProducts, filterProducts, setDrawer, updateBalance } = appSlice.actions

export default appSlice.reducer


