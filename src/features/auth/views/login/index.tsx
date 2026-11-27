import { useState, type CSSProperties } from 'react'
import { Button, Form, Input, message } from 'antd'
import bgLogin from '@/global/assets/bg-login.jpg'
import { useNavigate } from 'react-router-dom'
import './Login.scss'

type LoginFormValues = {
  email: string
  password: string
}

type SignUpFormValues = {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

const Login = () => {
  const navigate = useNavigate()
  const [isSignup, setIsSignup] = useState(false)
  const [messageApi, contextHolder] = message.useMessage()

  const handleLoginSubmit = (values: LoginFormValues) => {
    messageApi.success(`Welcome back, ${values.email}!`)
    navigate('/')
  }

  const handleSignUpSubmit = (values: SignUpFormValues) => {
    messageApi.success(`Account created for ${values.fullName}.`)
  }

  const wrapperStyle = {
    '--login-bg-image': `url(${bgLogin})`
  } as CSSProperties

  return (
    <div className='login-page'>
      {contextHolder}
      <div className={`wrapper ${isSignup ? 's-signup' : ''}`} style={wrapperStyle}>
        <div className='form login'>
          <h2 className='redgamers'>MT_TECH</h2>

          <Form<LoginFormValues>
            className='auth-form'
            layout='vertical'
            onFinish={handleLoginSubmit}
            autoComplete='off'
            requiredMark={false}
          >
            <Form.Item
              label='Email'
              name='email'
              rules={[
                { required: true, message: 'Please enter your email.' },
                { type: 'email', message: 'Please enter a valid email address.' }
              ]}
            >
              <Input className='placeholder' placeholder='Email' />
            </Form.Item>

            <Form.Item
              label='Password'
              name='password'
              rules={[{ required: true, message: 'Please enter your password.' }]}
            >
              <Input.Password className='placeholder' placeholder='Password' />
            </Form.Item>
            <div className='flex w-full justify-end'>
              <div className='cursor-pointer text-primary hover:text-primary-hover'>Forgot your password?</div>
            </div>
            <div className='mt-10 flex w-full justify-center'>
              <Form.Item className='w-full'>
                <Button type='primary' htmlType='submit' className='w-full'>
                  Sign In
                </Button>
              </Form.Item>
            </div>
          </Form>
        </div>

        <div className='slide-cadastro'>
          <div className='img'>
            <div className='img-text m-up'>
              <h2>New here?</h2>
              <p>Create an account to get access to the latest updates.</p>
            </div>
            <div className='img-text m-in'>
              <h2>Already have an account?</h2>
              <p>Sign in to continue where you left off.</p>
            </div>
            <button
              type='button'
              className='img-btn flex w-full items-center justify-center'
              onClick={() => setIsSignup((prev) => !prev)}
            >
              <span className='m-up'>Sign Up</span>
              <span className='m-in'>Sign In</span>
            </button>
          </div>

          <div className='form sign-up'>
            <h2>Create New Account</h2>

            <Form<SignUpFormValues>
              className='auth-form'
              layout='vertical'
              onFinish={handleSignUpSubmit}
              autoComplete='off'
              requiredMark={false}
            >
              <Form.Item label='Name' name='fullName' rules={[{ required: true, message: 'Please enter your name.' }]}>
                <Input className='placeholder' placeholder='Name' />
              </Form.Item>

              <Form.Item
                label='Email'
                name='email'
                rules={[
                  { required: true, message: 'Please enter your email.' },
                  { type: 'email', message: 'Please enter a valid email address.' }
                ]}
              >
                <Input className='placeholder' placeholder='E-mail' />
              </Form.Item>

              <Form.Item
                label='Password'
                name='password'
                rules={[
                  { required: true, message: 'Please enter a password.' },
                  { min: 8, message: 'Password must be at least 8 characters.' }
                ]}
              >
                <Input.Password className='placeholder' placeholder='Password' />
              </Form.Item>

              <Form.Item
                label='Confirm Password'
                name='confirmPassword'
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Please confirm your password.' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve()
                      }

                      return Promise.reject(new Error('Passwords do not match.'))
                    }
                  })
                ]}
              >
                <Input.Password className='placeholder' placeholder='Confirm password' />
              </Form.Item>
              <div className='mt-10 flex w-full justify-center'>
                <Form.Item className='w-full'>
                  <Button type='primary' htmlType='submit' className='w-full'>
                    Create Account
                  </Button>
                </Form.Item>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
