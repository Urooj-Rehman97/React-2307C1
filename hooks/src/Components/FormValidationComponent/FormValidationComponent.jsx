import React from 'react'
import './FormValidationComponent.css'
import { useForm } from 'react-hook-form'
import { DevTool } from '@hookform/devtools';


const FormValidationComponent = () => {
    const form = useForm();
    const { register, control, handleSubmit, formState: { errors } } = form;
    // const {name, ref, onChange,onBlur} = register("UserName");



    const onsubmit = () => {
        console.log("submit Successfully");
    }
    return (
        <div>
            <div className='myForm'>
                <h1>Register</h1>
                <form onSubmit={handleSubmit(onsubmit())}>
                    <div className='form-control'>
                        <label htmlFor="">UserName</label><br />
                        <input type="text" id='UserName' className='inputfields' {...register("UserName", {
                            required: "UserName is required", 
                            minLength: {
                                value: 3,
                                message: "UserName contain atleast 3 characters"
                            }, maxLength: {
                                value: 15,
                                message: "UserName does'nt containe more than 15 letters"
                            },
                            
                        })} />
                        <p>{errors.UserName && errors.UserName.message}</p>
                    </div>
                    <div className='form-control'>
                        <label htmlFor="">UserEmail</label><br />
                        <input type="text" id='UserEmail' className='inputfields' {...register("UserEmail", {
                            required: "UserEmail is required", 
                            pattern: {
                                value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                                message: "Invalid Email"
                            }
                        })} />
                        <p>{errors.UserEmail && errors.UserEmail.message}</p>

                    </div>
                    <div className='form-control'>
                        <label htmlFor="">Password</label><br />
                        <input type="text" id='UserName' className='inputfields' />
                    </div>
                    <button className='btn' type='submit'>Submit</button>
                </form>

            </div>
            <DevTool control={control} />
        </div>
    )
}

export default FormValidationComponent
