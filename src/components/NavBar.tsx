import React from 'react'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LogoIcon from "../images/logo.jpeg"
import "../css/Navbar.css"
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { filterProducts, setCurrentUser, setDrawer, setProducts } from '../redux/appSlice';
import { toast } from 'react-toastify';
import productService from '../services/ProductService';
import type { ProductType } from '../types/Types';
import { FaBasketShopping } from "react-icons/fa6";
import Badge from '@mui/material/Badge';
import type { RootState } from '../redux/store';





function NavBar() {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { basket } = useSelector((state: RootState) => state.basket)
    const { drawer } = useSelector((state: RootState) => state.app)

    const logout = () => {
        localStorage.removeItem("currentUser")
        dispatch(setCurrentUser(null))
        navigate("/login")
        toast.success("Çıkış İşlemi Gerçekleştirildi.")
    }

    const handleFilter = async (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {

        try {
            if (e.target.value) {
                // Filtreleme işlemi yapılıyor
                dispatch(filterProducts(e.target.value))

            } else {
                // silme işlemi de olabilir o yüzden ekranda tüm listeyi göstereceğiz
                const products: ProductType[] = await productService.getAllProducts()
                dispatch(setProducts(products))
            }
        } catch (error) {
            toast.error("Filtreleme işlemi esnasında bit hata oluştu: " + error)
        }
    }

    const openDrawer = () => {
        // dispatch(setDrawer(!drawer))
        dispatch(setDrawer(true))
    }


    return (
        <AppBar position="static" className="appbar">
            <Toolbar>
                <IconButton
                    onClick={() => navigate("/")}
                    edge="start" color="inherit" aria-label="menu" className="appbar-logo">
                    <img src={LogoIcon} alt="Logo" />
                </IconButton>


                <Typography onClick={() => navigate("/")} variant="h6" component="div" className="appbar-title">
                    ShopEase
                </Typography>
                <div style={{ display: 'flex', flexDirection: "row", alignItems: 'center', justifyContent: 'center', }}>
                    <TextField
                        onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleFilter(e)}
                        sx={{ marginRight: "20px" }}
                        id="searchInput"
                        type="text"
                        placeholder="bir şey ara..."
                        variant="standard"
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start" >
                                        <FaSearch />
                                    </InputAdornment>
                                ),
                            },
                        }}


                    />
                    <Badge onClick={openDrawer} badgeContent={basket.length} color="warning" sx={{ margin: "0px 10px", cursor: 'pointer' }}>
                        <FaBasketShopping style={{ fontSize: "30px", cursor: 'pointer' }} />
                    </Badge>


                    <Button onClick={logout} color="inherit" className="appbar-button" sx={{ color: "lightgray", }}>
                        Çıkış
                    </Button>
                </div>
            </Toolbar>
        </AppBar >

    )
}


export default NavBar
