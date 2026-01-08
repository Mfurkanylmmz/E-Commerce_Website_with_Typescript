import React from 'react'
import "../css/LoginPage.css"
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { IoPersonSharp } from "react-icons/io5";
import { FaLock } from "react-icons/fa";
import Button from '@mui/material/Button';
import { useFormik } from 'formik';
import { registerFormSchemas } from "../schemas/RegisterPageSchema";
import type { UserType } from "../types/Types";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import loginPageService from '../services/LoginPageService';
import { useDispatch } from 'react-redux';
import { setCurrentUser, setLoading } from '../redux/appSlice';


interface CheckUserType {
    result: boolean,
    currentUser: UserType | null
}


function LoginPage() {

    const dispatch = useDispatch();
    const navigate = useNavigate()

    const checkUser = (userList: UserType[], username: string, password: string): CheckUserType => {

        const response: CheckUserType = { result: false, currentUser: null }

        userList.forEach((user: UserType) => {
            if (user.username === username && user.password === password) {
                response.result = true;
                response.currentUser = user
            }

        })
        return response
    }

    const submit = async (values: any, action: any) => {
        try {
            dispatch(setLoading(true))

            const response: UserType[] = await loginPageService.login()
            if (response) {
                const checkUserResponse: CheckUserType = checkUser(response, values.username, values.password);
                if (checkUserResponse.result && checkUserResponse.currentUser) {
                    // Kullanıcı adı ve şifre doğru
                    dispatch(setCurrentUser(checkUserResponse.currentUser))
                    localStorage.setItem("currentUser", JSON.stringify(checkUserResponse.currentUser))
                    navigate("/")

                } else {
                    // Kullanıcı adı ve şifre Yanlış
                    toast.error("Kullanıcı adı veya parola yanlış: ")
                }
            }
        } catch (error) {
            toast.error("Giriş yapılırken bir hata oluştu: " + error)
        } finally {
            dispatch(setLoading(false))
        }
    }
    const clearInput = () => {
        resetForm()
    }


    const { values, handleChange, handleSubmit, errors, resetForm } = useFormik({
        initialValues: {
            username: '',
            password: '',

        },
        onSubmit: submit,
        validationSchema: registerFormSchemas
    });
    return (
        <div className='login'>
            <div className='main'>
                <form onSubmit={handleSubmit} >
                    <div className='form-div'>
                        <TextField
                            id="username"
                            placeholder="Kullanıcı Adı"
                            value={values.username}
                            onChange={handleChange}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <IoPersonSharp />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            variant="standard"
                            helperText={errors.username && <span style={{ color: "red" }}>{errors.username} </span>}
                        />
                        <TextField
                            id="password"
                            type="password"
                            placeholder="Şifre"
                            value={values.password}
                            onChange={handleChange}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <FaLock />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            variant="standard"
                            helperText={errors.password && <span style={{ color: "red" }}>{errors.password} </span>}
                        />
                        <div>
                            <Button type="submit" className='button'>Giriş Yap</Button>
                            <Button onClick={clearInput} className='button'>Temizle</Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginPage
