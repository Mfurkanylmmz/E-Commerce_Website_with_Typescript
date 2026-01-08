
import "../css/RegisterPage.css"
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { IoPersonSharp } from "react-icons/io5";
import { FaLock } from "react-icons/fa";
import Button from '@mui/material/Button';
import { useFormik } from 'formik';
import { registerFormSchemas } from "../schemas/RegisterPageSchema";
import registerPageService from "../services/RegisterPageService";
import type { UserType } from "../types/Types";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";



function RegisterPage() {





    const navigate = useNavigate()

    const submit = async (values: any, action: any) => {
        try {
            const payload: UserType = {
                id: String(Math.floor(Math.random() * 99999)),
                username: values.username,
                password: values.password,
                balance: 1000
            }
            const response = await registerPageService.register(payload)
            if (response) {
                clearInput();
                toast.success("Kullanıcı Başarılı bir şekilde kayıt edildi = " + response.username)
                navigate("/login")
            }
        } catch (error) {
            toast.error("Kullanıcı kayıt edilirken bir hata oluştu")
        }
    }

    const { values, handleChange, handleSubmit, errors, resetForm } = useFormik({
        initialValues: {
            username: '',
            password: '',

        },
        onSubmit: submit,
        validationSchema: registerFormSchemas
    });



    const clearInput = () => {
        resetForm()
    }

    return (
        <div className='register'>
            <div className='main'>
                <form onSubmit={handleSubmit}>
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
                            <Button type="submit" className='button'>Kaydol</Button>
                            <Button onClick={clearInput} className='button'>Temizle</Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RegisterPage
