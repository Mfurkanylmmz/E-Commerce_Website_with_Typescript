import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import type { ProductType } from '../types/Types'
import "../css/HomePage.css"
import { FaTurkishLiraSign } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';




interface ProductCardProps {
    product: ProductType
}

function ProductCard(props: ProductCardProps) {

    const { id, title, price, description, category, image, rating } = props.product
    const navigate = useNavigate()

    return (<div className='product-card'>


        <Card sx={{ maxWidth: 400, cursor: "pointer", }}>
            <img src={image} width={200} height={200} />
            <CardContent sx={{ height: "250px" }}>
                <Typography gutterBottom variant="h5" component="div">
                    {title.substring(0, 50)}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {description.substring(0, 150)}...
                </Typography>

            </CardContent>
            <div className='price'>
                <span style={{ marginLeft: "20px" }}>{price} </span>
                <FaTurkishLiraSign />

            </div>

            <CardActions>
                <Button
                    onClick={() => navigate("/product-detail/" + id)}
                    size="small" variant="contained" color="info">Detay</Button>

            </CardActions>
        </Card>
    </div>
    )
}

export default ProductCard

