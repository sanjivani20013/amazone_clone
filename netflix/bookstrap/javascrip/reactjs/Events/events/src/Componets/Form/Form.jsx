import React from 'react'
import "./form.css";

const Form = () => {
    return (
        <>
           <form action="" className="registratrionform">
                <div className='formgroup'>
                    <label htmlFor="username">Enter your name</label>
                    <input type="text"
                        name=''
                        id=''
                        className='inputfield'
                        placeholder='enter your name' />
                </div>


                <div className='formgroup'>
                    <label htmlFor="email">Enter your email id</label>
                    <input type="email"
                        name=''
                        id=''
                        className='inputfield'
                        placeholder='enter email' />
                </div>
                <div className='formgroup'>
                    <label htmlFor="password">Enter your password</label>
                    <input type="password"
                        name=''
                        id=''
                        className='inputfield'
                        placeholder='password' />
                        </div>
                <div className='formgroup'>
                    <label htmlFor="confirm password">confirm </label>
                    <input type="password"
                        name=''
                        id=''
                        className='inputfield'
                        placeholder='password' />
                        </div>   

                 <div className="formgroup checkbox-group">
  <input
    type="checkbox"
    id="terms"
    name="terms"
  />
  <label htmlFor="terms">
    I agree to the Terms & Conditions
  </label>
</div>

<button type="submit">Submit</button>            

            </form>


        </>
    );
};

export default Form;

